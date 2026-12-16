import{$ as e,$t as t,A as n,Bt as r,F as i,G as a,I as o,J as s,K as c,Kt as l,M as u,Mt as d,Pt as f,Q as p,R as m,St as h,T as g,U as _,V as v,W as y,Wt as b,Xt as x,_n as S,at as C,bn as w,bt as T,d as E,et as D,f as O,g as k,gn as A,gt as j,h as M,hn as N,ht as P,i as F,jt as ee,l as te,mn as ne,mt as re,nn as ie,ot as ae,pn as oe,pt as I,r as se,rn as ce,u as le,v as L,w as ue,wn as de,xn as fe,yn as pe}from"./three.module-BPJUeKdQ.js";import{t as me}from"./RoundedBoxGeometry-CJT2W8jl.js";import{C as he,D as ge,L as _e,M as ve,T as ye,bt as be,c as xe,d as Se,g as Ce,m as we,v as Te,yt as Ee,z as De}from"./lake-site-ZIUXb6DA.js";import{J as Oe,ot as ke,q as R}from"./tuning-B3kaOMLV.js";import{A as Ae,D as je,E as Me,F as Ne,G as Pe,L as Fe,M as Ie,_ as Le,c as Re,d as ze,f as Be,it as Ve,j as He,m as Ue,o as z,p as We,s as Ge,t as Ke,w as qe}from"./variant-network-LhWZicFC.js";import{C as Je,b as Ye,c as Xe,r as Ze}from"./sky-Cry0YV5L.js";import{f as Qe}from"./demo-DZLhUQ_Y.js";import{A as $e,C as et,M as tt,N as nt,S as rt,T as it,_ as at,a as ot,c as st,d as ct,f as lt,g as ut,h as dt,i as ft,j as pt,k as mt,l as ht,n as gt,o as _t,p as vt,r as yt,s as bt,t as xt,u as St,v as Ct,w as wt,y as Tt}from"./pines-3ZW62VMD.js";import{t as Et}from"./BufferGeometryUtils-w7KVSTqZ.js";F.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pe},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},se.line={uniforms:A.merge([F.common,F.fog,F.line]),vertexShader:`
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
		`};var Dt=class extends x{constructor(e){super({type:`LineMaterial`,uniforms:A.clone(se.line.uniforms),vertexShader:se.line.vertexShader,fragmentShader:se.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},Ot=new te,kt=new w,At=class extends y{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new i([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new i([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new a(t,6,1);return this.setAttribute(`instanceStart`,new s(n,3,0)),this.setAttribute(`instanceEnd`,new s(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new a(t,6,1);return this.setAttribute(`instanceColorStart`,new s(n,3,0)),this.setAttribute(`instanceColorEnd`,new s(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new de(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new te);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ot.setFromBufferAttribute(t),this.boundingBox.union(Ot))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ie),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)kt.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(kt)),kt.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(kt));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},jt=new fe,Mt=new w,Nt=new w,B=new fe,V=new fe,Pt=new fe,Ft=new w,It=new re,H=new D,Lt=new w,Rt=new te,zt=new ie,Bt=new fe,Vt,Ht;function Ut(e,t,n){return Bt.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Bt.multiplyScalar(1/Bt.w),Bt.x=Ht/n.width,Bt.y=Ht/n.height,Bt.applyMatrix4(e.projectionMatrixInverse),Bt.multiplyScalar(1/Bt.w),Math.abs(Math.max(Bt.x,Bt.y))}function Wt(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){H.start.fromBufferAttribute(i,r),H.end.fromBufferAttribute(a,r),H.applyMatrix4(n);let o=new w,s=new w;Vt.distanceSqToSegment(H.start,H.end,s,o),s.distanceTo(o)<Ht*.5&&t.push({point:s,pointOnLine:o,distance:Vt.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function Gt(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;Vt.at(1,Pt),Pt.w=1,Pt.applyMatrix4(t.matrixWorldInverse),Pt.applyMatrix4(r),Pt.multiplyScalar(1/Pt.w),Pt.x*=i.x/2,Pt.y*=i.y/2,Pt.z=0,Ft.copy(Pt),It.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(B.fromBufferAttribute(s,t),V.fromBufferAttribute(c,t),B.w=1,V.w=1,B.applyMatrix4(It),V.applyMatrix4(It),B.z>u&&V.z>u)continue;if(B.z>u){let e=B.z-V.z,t=(B.z-u)/e;B.lerp(V,t)}else if(V.z>u){let e=V.z-B.z,t=(V.z-u)/e;V.lerp(B,t)}B.applyMatrix4(r),V.applyMatrix4(r),B.multiplyScalar(1/B.w),V.multiplyScalar(1/V.w),B.x*=i.x/2,B.y*=i.y/2,V.x*=i.x/2,V.y*=i.y/2,H.start.copy(B),H.start.z=0,H.end.copy(V),H.end.z=0;let o=H.closestPointToPointParameter(Ft,!0);H.at(o,Lt);let l=I.lerp(B.z,V.z,o),d=l>=-1&&l<=1,f=Ft.distanceTo(Lt)<Ht*.5;if(d&&f){H.start.fromBufferAttribute(s,t),H.end.fromBufferAttribute(c,t),H.start.applyMatrix4(a),H.end.applyMatrix4(a);let r=new w,i=new w;Vt.distanceSqToSegment(H.start,H.end,i,r),n.push({point:i,pointOnLine:r,distance:Vt.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var Kt=class extends P{constructor(e=new At,t=new Dt({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)Mt.fromBufferAttribute(t,e),Nt.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Mt.distanceTo(Nt);let i=new a(r,2,1);return e.setAttribute(`instanceDistanceStart`,new s(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new s(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Vt=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;Ht=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),zt.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?Ht*.5:Ut(r,Math.max(r.near,zt.distanceToPoint(Vt.origin)),s.resolution),zt.radius+=c,Vt.intersectsSphere(zt)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Rt.copy(o.boundingBox).applyMatrix4(a);let l;l=n?Ht*.5:Ut(r,Math.max(r.near,Rt.distanceToPoint(Vt.origin)),s.resolution),Rt.expandByScalar(l),Vt.intersectsBox(Rt)!==!1&&(n?Wt(this,t):Gt(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(jt),this.material.uniforms.resolution.value.set(jt.z,jt.w))}},qt={},Jt=new Map;function Yt(e,t=0){let n=Ne(e),r=Me(e,t),i=e+`:`+(e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||n||r?t%2:0),a=Jt.get(i);if(a)return a;let o=[],s=He(e);for(let i=0;i<z;i++){let a=We(i)-(s||n&&t%2==1||r&&r.w%2==0?1:0),c=Ue(i)-(s||n&&t%2==0||r&&r.d%2==0?1:0),l=Le(e,a,c,0,[],()=>!1,t);if(l.reason||l.pad?.x!==a||l.pad.z!==c)continue;let u=qe(e,a,c,t),d=je(e)?Ae(e,a,c,t):e===`heliport`?Pe(a,c,t):n?Fe(a,c,t):s?Ie(a,c):[{x:a,z:c}];o.push({i,foot:d.map(e=>Be(e.x,e.z)),ink:u&&u.high-u.low>.045?2:1})}return Jt.set(i,o),o}function Xt(e,t,n,r){let i=new Uint8Array(z);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<Re*2&&t.z<Ge*2&&(i[Be(t.x,t.z)]=1);let a=new Int8Array(z),o=new Uint8Array(z),s=0,c=0;for(let{i:n,foot:l,ink:u}of Yt(e,t))l.some(e=>i[e]||(a[e]||=r(We(e),Ue(e))?1:-1)===1)||(o[n]=u,s++,u===2&&c++);return{field:o,available:s,leveling:c,dots:He(e)||e===`heliport`||Ne(e)||je(e)}}var Zt=new Uint8Array(z),Qt=new g(Zt,Re,Ge,b,S);Qt.minFilter=Qt.magFilter=h,Qt.generateMipmaps=!1,Qt.needsUpdate=!0;var $t={value:Qt},en={value:0};function tn(e,t,n=0){let r=t?Me(t,n):null;if(en.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:Ne(t??``)?4+n%2:3:1:0,e)for(let t=0;t<z;t++){let n=e.field[t]*105;if(Zt[t]!==n){for(let n=t;n<z;n++)Zt[n]=e.field[n]*105;Qt.needsUpdate=!0;break}}}var nn=`
uniform sampler2D surveyInk;
uniform float surveyShape;
void paintBuildSurvey(inout vec3 lit,vec3 world){
  if(surveyShape<.5||world.y<.04)return;
  vec2 p=world.xz;
  vec2 extent=vec2(${Re}.,${Ge}.);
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
`,U={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},rn=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:Ye(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=U.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=U.starved),this.offline||this.dry){let n=this.offline?U.offline:U.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=U.paused:t&&(e.z=U.paused):e.x=U.paused),!e.x&&this.waiting&&(e.x=U.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},an={queued:new L(`#ffc367`),building:new L(`#71f6e1`),powered:new L(`#5ed3b3`),offline:new L(`#abc5e2`),damage:new L(`#ff866a`),starved:new L(`#e3e9f1`)},on=new L(`#fff4bf`);function sn(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var cn=new d(1,1),ln=`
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
`,un=`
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
    vec3 hue=glyph==${U.starved}.?vec3(.78,.84,.94):
             glyph==${U.offline}.?vec3(.38,.65,1.):
             glyph==${U.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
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
    if(glyph==${U.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${U.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${U.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${U.offline}.){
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
`;function dn(e){let t={signs:{value:new w},lift:{value:0},raised:{value:0},delivered:{value:0}},n=new P(cn,new x({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:ln,fragmentShader:un}));return qt.reserve?.(n.material),n.visible=!1,n.frustumCulled=!1,n.renderOrder=3,{badge:n,meter:t,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new rn}}var fn={place:an.queued,ready:an.building,damage:an.damage,offline:an.offline,loss:an.damage},pn=new l(.68,1.14,40);function mn(e){let t=new x({uniforms:{tint:{value:fn[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new P(pn,t);return n.rotation.x=-Math.PI*.5,n}var hn=`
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
`,gn=new Uint8Array(z*4),_n=new Uint8Array(z*4),vn=new g(gn,Re,Ge),yn=new Float32Array(z*8),bn=new g(yn,Re*2,Ge,r,o);for(let e of[vn,bn])e.minFilter=e.magFilter=h,e.generateMipmaps=!1,e.needsUpdate=!0;var xn={idle:0,pylon:1,place:2,selected:3,hover:4,view:5,invalid:6},Sn={round:0,cone:0,shield:1,field:2,close:3,roam:4,spot:5,repair:6,ring:7},Cn={value:0},wn={value:0},Tn={value:0},En={value:0},Dn={value:new fe(0,0,0,0)},On={value:new w},kn={value:new w},An={planVisible:Cn,planField:{value:vn},rangeAtlas:{value:bn},rangeMode:wn,rangeCount:Tn,rangeClock:En,rangeTarget:Dn,targetStatus:On,gateLink:kn};function jn(e){e?kn.value.set(e.x/2,e.z/2,6):kn.value.set(0,0,0)}var Mn=32,Nn=.045;function Pn(e,t=0,n=0,r=-1,i=!0,a=!1){Dn.value.set((e?.x??0)/2,(e?.z??0)/2,t/2,n/2),On.value.set(r,+i,+a)}var Fn=`idle`,In=``,Ln=!1,Rn=0,zn=[],Bn,Vn=()=>!Ln&&(Fn===`place`||Fn===`selected`||Fn===`hover`);function Hn(e,t){Ln=t,Rn=Vn()?Rn+e:0,En.value=Vn()?Rn:-1}function Un(e,t,n){(Fn!==e||In!==n)&&(Rn=0),In=n,Fn=e,zn=t,Cn.value=Number(e!==`idle`),wn.value=xn[e],Tn.value=t.length,Hn(0,Ln)}function Wn(){Un(`idle`,[],``)}function Gn(e){Bn=void 0;for(let t=0;t<e.length;t++)if(e[t]!==gn[t]){gn.set(e),vn.needsUpdate=!0;break}}function Kn(e){Un(`pylon`,[],``),Gn(e)}function qn(e,t,n=``,r){if(!t.length){Wn();return}Un(e,t,n);let i=t[0].hidden;if(e===`place`&&r){wn.value=xn.pylon;for(let e=0;e<r.length;e+=4)_n[e]=r[e],_n[e+1]=r[e+1],_n[e+2]=0;for(let e of i)_n[e*4+2]=255;Gn(_n)}else if(e!==`view`&&Bn!==i){Bn=i,gn.fill(0);for(let e of i)gn[e*4+2]=255;vn.needsUpdate=!0}let a=0,o=!1,s=e=>{let t=Math.fround(e);yn[a]!==t&&(yn[a]=t,o=!0),a++};for(let{kind:e,x:n,z:r,reach:i,facing:a,shape:o}of t)s(n/2),s(r/2),s(i/2),s(o.blind/2),s(a),s((o.width??0)*Je*.5),s(o.type===`cone`&&!o.locked?(o.turn??0)*Je:0),s(Sn[e===`bulwark`?`shield`:e===`shield`||e===`repair`?e:o.type]);o&&(bn.needsUpdate=!0)}function Jn(){let e=Tn.value,{x:t,y:n,z:r,w:i}=Dn.value;return{planVisible:Cn.value,mode:Fn,count:e,reduced:Ln,animated:Vn(),elapsed:Rn,target:Fn===`selected`&&r>0?{x:t*2,z:n*2,radius:r*2,hunt:i*2,reload:On.value.x}:null,ring:0,wash:Fn===`view`?e:0,focus:Fn===`selected`||Fn===`place`?e:0,blind:zn.filter(e=>e.shape.blind>0).length,strong:0,hidden:zn[0]?.hidden.length??0,outline:Fn===`hover`?e:0,field:zn.filter(e=>e.shape.type===`field`).length,ranges:zn.map(({kind:e,x:t,z:n,reach:r,facing:i,shape:a})=>({kind:e,x:t,z:n,reach:r,facing:i,blind:a.blind,width:a.width??0,turn:a.type===`cone`&&!a.locked?a.turn??0:0}))}}var Yn=`
  if(rangeMode==${xn.pylon}){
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
`,Xn=`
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
${hn}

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
      float phase=abs(fract(atan(v.x,v.y)*${Mn}./6.28318531)-.5);
      float dash=1.-smoothstep(.29-aa,.29+aa,phase);
      float width=max(${Nn},aa);
      float edge=(1.-smoothstep(width,width+aa*2.+.045,rim))*dash;
      float strip=(1.-smoothstep(width-aa,width+aa,rim))*dash;
      GUIDE_STROKE(edge);
      lit=mix(lit,vec3(.035,.025,.12),.78*edge);
      lit=mix(lit,vec3(1.18,.85,1.63),strip);
    }
  }
  if(rangeCount==0)return;
  bool view=rangeMode==${xn.view}, hover=rangeMode==${xn.hover}, invalid=rangeMode==${xn.invalid};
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
    ivec2 cell=ivec2(2*(i%${Re}),i/${Re});
    vec4 site=texelFetch(rangeAtlas,cell,0);
    vec4 shape=texelFetch(rangeAtlas,cell+ivec2(1,0),0);
    vec2 v=p-site.xy;
    bool shield=shape.w==${Sn.shield}.;
    bool field=shape.w==${Sn.field}.||shape.w==${Sn.repair}.;
    bool roam=shape.w==${Sn.roam}.||shape.w==${Sn.repair}., spot=shape.w==${Sn.spot}.;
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
    float shade=texture2D(planField,p/vec2(${Re}.,${Ge}.)).b;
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
        if(shape.w==${Sn.close}.)ripple+=.25*rangeCrest(travel-.26/period,d-blind,span,aa);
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
      else if(shape.w==${Sn.ring}.){
        if(gap<1.4)light=mortarDrops(angle+.92,gap,reach,aa);
        if(blind>0. && d-blind<1.4)light+=mortarDrops(.88-angle,d-blind,blind,aa);
      }else if(shape.w==${Sn.close}. && gap<2.3)light=waterCrests(angle,gap,reach,aa);
      else if(shape.w==${Sn.round}. && gap<2.5)light=pulseCrescents(angle,gap,reach,aa);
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
  if(rangeMode==${xn.selected} && rangeTarget.z>0.){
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
`;function Zn(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-range-v3`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,An),e.fragmentShader=Xn+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      paintRange(outgoingLight,vBoxPos.xz/2.);
      #include <opaque_fragment>
    `),qt.project?.(e)}}var Qn=new Uint8Array(z*4),$n=new g(Qn,Re,Ge,r,S);$n.minFilter=$n.magFilter=C,$n.generateMipmaps=!1,$n.needsUpdate=!0;var er={value:$n},tr={value:0},nr=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],rr={value:0},ir={value:0};function ar(e){let t=nr.indexOf(e);t>=0&&(rr.value=t)}var or=new Uint8Array(z),sr,cr=new Uint8Array(z),lr=new Float32Array(z).fill(-10),ur=new Float32Array(z).fill(-10),dr=1.8,fr=0,pr=0,mr=new Uint8Array(z);function hr(e){let t=new Float32Array(z).fill(1/0);for(let n of e.nodes)if(Ke(n.kind)&&n.online&&n.progress===1)for(let e of ze(n.x,n.z,n.kind))t[e]=Math.min(t[e],Math.hypot(We(e)-n.x,Ue(e)-n.z));return t}function gr(e,t){ur[e]<-9&&pr++,ur[e]=fr+(Number.isFinite(t)?t:0)*.09,lr[e]=fr}function _r(){if(!sr)return;let e=hr(sr);for(let t=0;t<z;t++)cr[t]&&gr(t,e[t]);br()}function vr(e){sr=e;let t=!1,n;for(let r=0;r<z;r++){let i=e.wetTiles[r];or[r]!==i&&(or[r]=i,t=!0);let a=e.claimedTiles[r];cr[r]!==a&&(a&&fr-lr[r]>dr&&gr(r,(n??=hr(e))[r]),!a&&ur[r]>-9&&(ur[r]=-10,pr--),cr[r]=a,t=!0)}t&&br()}function yr(e){fr+=e,ir.value=fr,pr>0&&br()}function br(){tr.value=Number(cr.includes(1)||mr.includes(1));for(let e=0;e<z;e++){let t=fr-ur[e],n=e*4,r=.83;ur[e]>-9&&t>=r&&(ur[e]=-10,pr--),Qn[n]=cr[e]*255,Qn[n+1]=mr[e]*255,Qn[n+2]=cr[e]&&t>=0&&t<r?Math.round(255*Math.sin(t/r*Math.PI)**1.65):0,Qn[n+3]=or[e]*255}$n.needsUpdate=!0}var xr={warmth:`vec3 warm=turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009);
          turf=mix(turf,warm,area*.72);`,survey:`turf=mix(turf,vec3(.67,.77,.25),area*.14);`,seed:`turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);`,pulse:`turf+=vec3(.119,.083,.012)*glint*area;`},Sr=`
      // Visuals are filtered in world space; all four share one authoritative mask.
      vec2 sizeClaim=vec2(${Re}.0,${Ge}.0);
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
          ${xr.warmth}
          turf=mix(turf,amber,outline*.23);
          ${xr.pulse}
        } else if(harvestStyle<1.5){
          // Matte chalk grid, with brighter corner pins and a sweep on capture.
          ${xr.survey}
          turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
          turf=mix(turf,amber,tipMarks*outline*.76+outline*.11);
          float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
          turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
        } else if(harvestStyle<2.5){
          // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
          ${xr.seed}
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
        ${Yn}
        diffuseColor.rgb=turf;
      }
`,Cr={value:1},wr=e=>{Cr.value=+e},Tr=R.cols+1,Er=R.rows+1;function Dr(){let e=new Uint8Array(Tr*Er*4),t=new Uint8Array(e.length),n=new g(e,Tr,Er);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function a({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=R.cols||s<0||s>=R.rows||n<0)return;let c=4*(s*Tr+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*Te))+l;t[c]=t[c+4+1]=t[c+Tr*4+2]=t[c+(Tr+1)*4+3]=u,i=!0}function o(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:a,finish:o}}var Or=Dr(),kr={value:0},Ar={value:1},jr={value:new fe(0,0,0,0)};function Mr(e,t=[]){let n=0,r=Ar.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3){let t=Math.floor((i.x-e.x)/2)+r,a=Math.floor((i.z-e.z)/2)+r,o=a===-1?t:a===6?6+t:t===-1?12+a:18+a;n|=1<<o;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?jr.value.set(e.x/2,e.y/2,e.z/2,n):jr.value.w=0,n}var Nr={value:new fe},Pr={value:new L};function Fr(e,t){!e||!t?Nr.value.w=0:(Nr.value.set(e.x/2,e.y/2,e.z/2,1),Pr.value.set(t))}var Ir=`
${Xn}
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
    vec4 codes=floor(texture2D(siteCorners,(k+.5)/vec2(${Tr}.,${Er}.))*255.+.5);
    // Reject a different shelf, even a blade overlapping a lower ledge.
    vec4 tier=(mod(codes,16.)-1.)*${Te};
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
`;function Lr(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:Cr,harvestField:er,harvestStyle:rr,harvestClock:ir,harvestVisible:tr,...An,siteCorners:{value:Or.texture},siteVisible:Or.visible,siteClock:kr,siteMint:{value:an.building},siteAmber:{value:an.queued},cursorPad:Nr,cursorHue:Pr,shore:jr,shoreSize:Ar,siteLost:{value:an.offline},siteDamage:{value:an.damage}}),n&&Object.assign(e.uniforms,{surveyInk:$t,surveyShape:en});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=(n?Ir.replace(`codes*=step(abs(tier-shelf),vec4(.03));`,``).replace(`abs(shelf-cursorPad.y)<.04`,`abs(shelf-cursorPad.y)<.28`)+nn:Ir)+e.fragmentShader.replace(r,`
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
          ${Sr}
        }
      }
    `).replace(`#include <opaque_fragment>`,`
      ${n?`paintBuildSurvey(outgoingLight, here); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf);
      if(shelf>=-.01)paintRange(outgoingLight,receiver);
      #include <opaque_fragment>
    `),qt.project?.(e)}var Rr=-1.35;function zr(e){Cr.value=Number(e)}var Br=`      float wave=sin(p.x*1.6+p.y*.8)*sin(p.y*2.3)+.6*sin(p.x*4.3-p.y);
      float grain=fract(52.982*fract(dot(floor(p*12.),vec2(.06711,.005837))));
      diffuseColor.rgb*=1.+.026*wave+.045*(grain-.5);
      if(here.y<-.1) {
        diffuseColor.rgb*=1.+.12*sin(p.y*4.+.4*wave)+.08*wave;
        diffuseColor.rgb+=.28*smoothstep(.95,1.,sin(p.y*8.+wave*.4))*smoothstep(.72,1.,sin(p.x*3.4+p.y));
      }`;function Vr(e,t){let n=new T({vertexColors:!0,roughness:.92,side:2});return(e||t)&&(n.customProgramCacheKey=()=>(e?.key??`quarry`)+(t?`-recess`:``)),n.onBeforeCompile=n=>{t&&(n.uniforms.recess={value:t}),e&&(n.uniforms.finishMask={value:e.mask}),e?.pigment&&(n.uniforms.groundPigment={value:e.pigment}),e?.footprint&&(n.uniforms.footprint={value:e.footprint}),n.vertexShader=`varying vec3 here;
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
      ${e?.paint??Br}
    `),Lr(n)},n}var Hr=Vr(),Ur=new T({vertexColors:!0,side:2,roughness:1}),W=(e,t)=>new w(e[0],t,e[1]),Wr=e=>new L(e).toArray(),Gr=class{positions=[];colours=[];tri(e,t,n,r){this.positions.push(...e.toArray(),...t.toArray(),...n.toArray());let i=Wr(r);this.colours.push(...i,...i,...i)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}mesh(e){let t=new O;t.setAttribute(`position`,new i(this.positions,3)),t.setAttribute(`color`,new i(this.colours,3)),t.computeVertexNormals();let n=new P(t,e);return n.receiveShadow=!0,n.castShadow=!0,n}},Kr=[`#995044`,`#cc6540`,`#e78443`,`#f8ac5c`,`#f6c27b`,`#d87a44`,`#f49a54`,`#ffc47c`];function qr(e,t,n,r,i,a){let o=[Rr,-.88,-.47,-.23,.14,.25,.66,1,1.38,1.82,2,2.56,2.78,3.2,3.65,3.85,4.3,4.66,4.93,5.42,5.87,6.1,6.6],s=.22,c=Rr,l=Rr;for(let a=1;a<o.length&&(c<r-s||l<i-s);a++){let u=Math.min(r-s,o[a]),d=Math.min(i-s,o[a]);e.quad(W(t,c),W(n,l),W(n,d),W(t,u),Kr[(a-1)%Kr.length]),c=u,l=d}e.quad(W(t,r-s),W(n,i-s),W(n,i-.11),W(t,r-.11),r>0?`#955730`:`#c78451`),e.quad(W(t,r-.11),W(n,i-.11),W(n,i),W(t,r),a)}function Jr(e,t=Ur,n=!1){let r=new Gr,a=[],o=()=>{for(;a.length/2<r.positions.length/3;)a.push(-1,-1)};for(let t=1;t<e.length;t++){let i=e[t-1],s=e[t],c=(e,t)=>W(e.left,e.y).lerp(W(e.right,e.y),t),l=(e,t,l)=>{n&&(o(),a.push(e,i.t,e,s.t,t,s.t,e,i.t,t,s.t,t,i.t)),r.quad(c(i,e),c(s,e),c(s,t),c(i,t),l)};l(0,.045,`#ad6140`),l(.045,.095,`#fff1ab`),l(.095,.905,`#f8b955`),l(.905,.955,`#fff1ab`),l(.955,1,`#ad6140`),qr(r,i.left,s.left,i.y,s.y,`#ffcd77`),qr(r,i.right,s.right,i.y,s.y,`#ffcd77`)}let s=Math.sign(e.at(-1).y-e[0].y),c=Math.max(1,Math.round(e.length/Math.max(2,Math.round(e.length/22))));if(s&&e.length>18)for(let t=c;t<e.length-5;t+=c){let n=e[t],i=W(n.right,0).sub(W(n.left,0)).multiplyScalar(.5),a=W(e[t+1].centre,e[t+1].y).sub(W(e[t-1].centre,e[t-1].y)).normalize().multiplyScalar(s*Math.min(1,i.length())),o=(e,t)=>W(n.centre,n.y+.035).addScaledVector(i,e).addScaledVector(a,t);for(let e of[-1,1]){let t=[o(0,.08),o(e*.38,-.32),o(e*.38,-.08),o(0,.32)];e*s>0&&t.reverse(),r.quad(...t,`#fff5ce`)}}for(let t of[e[0],e.at(-1)])qr(r,t.left,t.right,t.y,t.y,`#ffcd77`);let l=r.mesh(t);return n&&(o(),l.geometry.setAttribute(`uv`,new i(a,2))),l}function Yr(e,n,r){let i=new m,a=new Gr,o=new Gr,s=e.ramps.map(t=>_e(e,t)),c=Ve(e,s.map(he));for(let e of c){let n=ge(e.tier),r=e.polygons,i=e.tier===-1?`#17c7d1`:e.tier===0?`#edc692`:[`#94d659`,`#78cb55`,`#a2db4e`,`#8dd752`,`#76ca51`,`#a3d84a`,`#91d647`,`#89da52`,`#afe25a`][e.tier-1];for(let s of r){let r=s.map(e=>e.slice(0,-1).map(([e,t])=>new pe(e,t))),c=t.triangulateShape(r[0],r.slice(1)),l=r.flat().map(e=>new w(e.x,n,e.y));for(let[e,t,n]of c)a.tri(l[e],l[n],l[t],i);for(let t of s)for(let r=1;r<t.length;r++)qr(o,t[r-1],t[r],n,n,e.tier>0?`#57ac3d`:i)}}let l=a.mesh(n||r?Vr(n,r):Hr),u=o.mesh(n?.walls??Ur);u.name=`Quarry wall faces`,i.add(l,u),s.forEach((e,t)=>{let r=Jr(e,n?.road,n?.laneUV);r.userData.ramp=t,i.add(r)});let d=we(e);if(d.length){let e=new Gr;for(let{a:t,b:n,c:r}of d)e.tri(W(t.p,t.y),W(n.p,n.y),W(r.p,r.y),`#9e5746`);let t=e.mesh(n?.walls??Ur);t.userData.flareStamps=d.map(e=>e.stamp),i.add(t)}return n?.detail&&i.add(n.detail(c,s)),i}function Xr(t){t.traverse(t=>{(t instanceof P||t instanceof e)&&t.geometry.dispose()}),t.clear()}var{hypot:Zr,floor:Qr,min:$r,max:ei}=Math,ti=w,G=e=>new L(e),ni,ri;function ii(e){let t=new j({vertexColors:!0,side:2});return t.name=e?`Whistlepine / split facets`:`Whistlepine / silk`,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=e?e=>{e.uniforms.pigment={value:$e()},e.vertexShader=`varying vec2 shale;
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
    `)}:e=>{e.uniforms.pigment={value:$e()},e.vertexShader=`varying vec3 sodP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
sodP=position;`),e.fragmentShader=`varying vec3 sodP; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Fine marks roll down the front of a lock rather than ending at
      // the horizontal surface. Same mip chain as the painted sward.
      vec2 uv = vec2(sodP.x+.35*sodP.z, sodP.z-.71*sodP.y);
      vec4 ink=texture2D(pigment,uv*vec2(.18,.29));
      diffuseColor.rgb *= 1.+(ink.r-.5)*.37 + (ink.g-.5)*.27;
    `)},t}function ai(e){let t=new Float32Array(e.length*2);return t.set(e),t}var oi=class{mineral;verts=0;count=0;pos=new Float32Array(12288);col=new Float32Array(12288);idx=new Uint32Array(12288);uv;jade;constructor(e=!1,t=!1){this.jade=t,this.mineral=e,e&&(this.uv=new Float32Array(8192))}push(e,t,n,r=0,i=0){let a=this.verts++,o=a*3;return o===this.pos.length&&(this.pos=ai(this.pos),this.col=ai(this.col),this.uv&&=ai(this.uv)),this.uv&&(this.uv[2*a]=n??e.x-.78*e.z,this.uv[2*a+1]=e.y+.51*r+i),this.pos[o]=e.x,this.pos[o+1]=e.y,this.pos[o+2]=e.z,this.col[o]=t.r,this.col[o+1]=t.g,this.col[o+2]=t.b,a}tri(e,t,n){if(this.count===this.idx.length){let e=this.idx;this.idx=new Uint32Array(e.length*2),this.idx.set(e)}this.idx[this.count++]=e,this.idx[this.count++]=t,this.idx[this.count++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}mesh(){let e=this.mineral,t=new O;t.setAttribute(`position`,new E(this.pos.subarray(0,this.verts*3),3)),t.setAttribute(`color`,new E(this.col.subarray(0,this.verts*3),3)),this.uv&&t.setAttribute(`uv`,new E(this.uv.subarray(0,this.verts*2),2));let n=this.idx.subarray(0,this.count);t.setIndex(new E(this.verts<=65535?new Uint16Array(n):n,1)),t.computeBoundingSphere();let r=e?ri??=ii(!0):ni??=ii(!1),i=new P(t,r);return i.name=e?`Whistlepine / slab mantle`:`Whistlepine / wind-combed hem`,i.raycast=()=>{},i}},si=class{path;length;constructor(e){let t=e[0].s;this.path=e.map(e=>({...e,s:e.s-t})),this.length=this.path.at(-1).s}at(e){let t=this.path,n=0,r=t.length-1;for(e=$r(this.length,ei(0,e));r-n>1;){let i=Qr((n+r)*.5);t[i].s>e?r=i:n=i}let i=t[n],a=t[r],o=(e-i.s)/(a.s-i.s||1),s=i.nx+(a.nx-i.nx)*o,c=i.nz+(a.nz-i.nz)*o,l=Zr(s,c)||1;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,nx:s/l,nz:c/l,s:e,y:i.y+(a.y-i.y)*o,floor:i.floor+(a.floor-i.floor)*o}}};function K(e,t,n,r=0){return new ti(e.x+e.nx*t-e.nz*r,e.y+n,e.z+e.nz*t+e.nx*r)}var{cols:ci,rows:li}=R,{sin:ui,abs:di,min:q,max:fi,hypot:pi,ceil:mi}=Math,{lerp:hi,clamp:gi,smoothstep:J}=I;function _i(e,t){let n=[],r=[],i=e.at(-1),a=t(i);for(let o of e){let e=t(o);if(a*e<0){let t=a/(a-e),s=[hi(i[0],o[0],t),hi(i[1],o[1],t)];n.push(s),r.push(s)}e>=0&&n.push(o),e<=0&&r.push(o),i=o,a=e}for(let t of[n,r]){let n=0;for(let e=0,r=t.length-1;e<t.length;r=e++)n+=(t[e][0]-t[r][0])*(t[e][1]+t[r][1]);if(di(n)<.074)return[e]}return[n,r]}var vi={recess:G(`#532e42`),shale:G(`#7a4d66`),iron:G(`#b35646`),coral:G(`#f2824b`),apricot:G(`#ffb666`),quartz:G(`#ffdda5`)},yi={recess:G(`#766657`),shale:G(`#ae9b8b`),iron:G(`#d8b697`),coral:G(`#ffe0ba`),apricot:G(`#fff0d3`),quartz:G(`#fff9ec`)};function bi(e,t,n,r=0){let i=e.x+e.nx*n-e.nz*r,a=e.z+e.nz*n+e.nx*r;return i>.01&&i<ci-.01&&a>.01&&a<li-.01&&di(t.heightAt(i*2,a*2)/2-e.floor)<.012}function xi(e,t,n){let r=mi(e.length/.17),i=new Float32Array(r+1);for(let a=0;a<=r;a++){let o=e.at(e.length*a/r),s=t([o.x,o.z],[o.nx,o.nz],o.floor),c=.43;if(!n)c=.14;else if(o.floor<-.99)c=.095;else if(o.floor>0&&di(o.floor/.75-Math.round(o.floor/.75))>.002)c=.032;else if(s>.01)c=q(.42,s+.03);else for(let e of[.105,.21,.33,.495])if(!bi(o,n,e)){c=fi(.018,e-.136);break}i[a]=c}return t=>{let n=gi(t*r/e.length,0,r),a=q(r-1,Math.floor(n));return hi(i[a],i[a+1],n-a)}}function Si(e,t,n,r,i=!1){let{batch:a,rim:o,offset:s,rng:c,limit:l,site:u}=e,{recess:d,shale:f,iron:p,coral:m,apricot:h,quartz:g}=a.jade?yi:vi,_=0,v=0;for(let[e,n]of t)_+=e,v+=n;_/=t.length,v/=t.length;let y=o.at(_),b=y.y-y.floor,x=(c()-.26)*.236,S=(c()-.5)*.17,C=gi(.26+.44*(.57*y.nz-.72*y.nx)+r+.28*(c()-.5),0,1),w=J(C,.147,.88),T=f.clone().lerp(p,.18+.44*C).lerp(m,.81*w).multiplyScalar(.83+.224*c()),E=y.x*.47-y.z*.56+2.89*ui(_*2.7+v*4.8),D=2.27*ui(y.z*1.52+y.x*.72+v*7.37+_*.42),O=_+v*1.6,k=(e,t)=>{let r=o.at(e),a=r.y-r.floor,c=.031*ui(e*3.1+t*5.6)+.012*ui(e*9.68-t*4.6),u=hi(r.y-q(.054,a*.17),r.floor-.003,t)+c*t*(1-t)*4*q(1,a),d=i?.068*(t-v)-.025*(e-_):gi((t-v)*x+(e-_)*S,-.079,.079),f=J(q(e,o.length-e),0,.46),p=J(r.y-u,.07,q(.36,.99*a)),m=fi(.025,n+d+.075*(t-.34))*(.36+.64*f)*(.18+.82*p),h=s([r.x,r.z],[r.nx,r.nz],u),g=q(m,l(e),r.floor<-.99?.004+.095*(1-J(t,.32,1)):i?.43:.312),y=1-.984*J(h,0,.35)*J(t,.63,.988),b=.032*J(h,.04,.48)*J(t,.48,.93);return{at:e=>K(r,h+b+e*y,u-r.y),raise:g,u:E+e,slope:J(h,0,.71)*(1-.59*t)}},A=e=>{let t=.8*(1-J(e,.025,.31))+.55*J(e,.72,1);return T.clone().lerp(d,t).multiplyScalar(1-.12*e)},j=k(_,v),M=j.at(j.raise);T.lerp(h,.25*j.slope);let N=t.at(-1);for(let e of t){let t=e[0]-N[0],r=e[1]-N[1],o=pi(t,r*b);if(o<1e-4){N=e;continue}let s=gi(t/o,-1,1),l=s>.47&&N[1]+e[1]>.17,x=l?J(n,.179,.31)*J(s,.46,.91):0,S=gi(.57*C+.24*s+.13*r,.03,.95),E=fi(x*(.13+.84*w),l?.23*S:.052*S),P=d.clone().lerp(p,.15+.24*E).lerp(m,.31*E),F=T.clone().lerp(f,.36*(1-S)).lerp(h,E*.86),ee=F.clone().lerp(g,E*(.48+.38*w));N[1]>.99&&e[1]>.99&&(F.lerp(d,.64),ee.lerp(d,.55));let te=.89+.114*s+.17*r+c()*.129,ne=a.push(M,A(v).multiplyScalar(.982+.018*te),j.u,j.raise,D),re=j.slope>0&&fi(N[1],e[1])>.72,ie=fi(o>.57?3:1,mi(fi(di(t)/(re?.223:.48),di(r)*b/.79))),ae=.049+.021*v,oe=-1,I=-1,se=-1;for(let t=0;t<=ie;t++){let n=q(.28,.164/o),r=ie<3||t===0||t===ie?t/ie:hi(n,1-n,(t-1)/(ie-2)),s=hi(N[0],e[0],r),c=hi(N[1],e[1],r),l=k(s,c),d=.5+.5*ui(s*9.3+c*17.4+O),f=+(t===0||t===ie)*(.59+.41*d),p=ae*(.41+.71*d+1.37*f),m=hi(c,v,p),h=k(hi(s,_,p),m),g=q(i?.044:.084,h.raise*.38)*f,b=q(l.raise*.74,.017+(.019+.005*x)*d+g),S=a.push(l.at(-.008),P,l.u,0,D),C=a.push(l.at(l.raise-b),F.clone().multiplyScalar(.74+.29*d),l.u,.51*l.raise,D),w=h.at(h.raise-g),T=a.push(w,ee.clone().multiplyScalar(.72+.5*d-.31*f),h.u,h.raise,D),E=A(m).multiplyScalar(te-.135*f).lerp(ee,x*.16+.043),j=a.push(w,E,h.u,h.raise,D),M=k(hi(s,_,.47),hi(c,v,.47)),re=a.push(M.at(M.raise),A(hi(c,v,.47)).multiplyScalar(.69+.31*te),M.u,M.raise,D);if(t&&(a.quad(oe,S,C,I),a.quad(I,C,T,se),a.quad(j-5,j,re,re-5),a.tri(ne,re-5,re)),u&&c>=.999&&y.floor>=0&&l.raise>.16){let e=l.at(l.raise);u.contact(e.x,e.z,y.floor,.38,151)}oe=S,I=C,se=T}N=e}}function Ci(e,t,n){let{site:r,batch:i}=e,{recess:a,shale:o,iron:s,coral:c,apricot:l,quartz:u}=i.jade?yi:vi;if(!r||t.floor<0||t.y-t.floor<.85||!Ti(t,e))return;for(let e of[-.61,-.3,0,.3,.61])for(let n of[.14,.39,.61])if(!bi(t,r,n,e))return;let d=pt(Math.round(t.x*17683+t.z*72787+t.s*103)),f=.24+d()*.117;for(let e=0;e<3;e++){let p=e===0?f:(.32+.26*d())*f,m=p*(.6+.43*d()),h=e===0?0:(e===1?-.34:.279)*n,g=e===0?.267:.41+.05*d(),_=(e,n,r)=>K(t,g+n*p,r*m-(t.y-t.floor),h+e*p),v=s.clone().lerp(l,.174+.26*d()),y=s.clone().lerp(o,.06+.36*d()),b=y.clone().lerp(a,.65),x=_(0,0,0);r.contact(x.x,x.z,t.floor,p*1.63+.13,196);let S=i.push(_(-.13,0,1.05),v),C=[[-1,-.38],[.49,-.55],[.95,-.22],[.88,.41],[-.61,.62],[-1,.29]],w=-1;for(let e=0;e<=C.length;e++){let[t,r]=C[e%C.length],a=.81-.28*t*n+.15*r,o=v.clone().multiplyScalar(.86+.14*t+.15*r),s=y.clone().lerp(c,.19+.17*t),l=_(t*.63+.13,r*.67,a),d=i.push(_(t,r,-.11),b);i.push(_(t*.88+.09,r*.97,a-.12),s),i.push(l,v.clone().lerp(u,.43)),i.push(l,o),e&&(i.quad(w,d,d+1,w+1),i.quad(w+1,d+1,d+2,w+2),i.tri(S,d+3,w+3)),w=d}}}function wi(e,t,n,r,i){let a=t.length;if(a<.11)return;let o={batch:e,rim:t,offset:n,rng:r,site:i,limit:xi(t,n,i)},s=r()*9,c=e=>.5+.109*ui(s+e*.78)+.09*ui(2*s-.28*e),l=0,u=0,d=2.1+r()*4,f=1.2+s*.18;for(;l<a-1e-4;){let e=t.at(l),n=e.y-e.floor,p=.94+.31*q(n,2.4)+r()**1.14*1.94,m=q(a,l+p);for(let n=l+.66;n<m;n+=.18){let r=t.at(n);if(r.nx*e.nx+r.nz*e.nz<.812){m=n;break}}a-m<.57&&(m=a);let h=ui(s+.59*m),g=gi((.38+.35*h+.45*(r()-.5))*n,fi(-.19*(m-l),u-m+.26),q(.46*(m-l),.51*(a-m))),_=m===a?m:q(a-.25,m+g),v=(l+m)*.5,y=[[l,0],[m,0],[_,1],[u,1]],b=.237*ui(s+l*.89)+.09*ui(m*3.1),x=gi(.46+.95*(c(v)-.5)+.38*(r()-.5),.18,.79),S=(c(m)-c(l))/(m-l)+(.134+.54*(r()-.52))/fi(1,n),C=n>.74&&m-l>.5&&(r()<.74||n>2.42)?_i(y,([e,t])=>t-x-(e-v)*S):[y],w=Ei(n)*(.226+r()*.121),T=.079+r()*.091,E=C.length===2&&r()<.57,D=v+(r()-.5)*(m-l)*.49;for(let[e,t]of C.entries()){let i=e===0,a=E?i?w:T:i?.079+.182*r():.114+.098*r(),s=m-l>.97&&n>1.25&&r()<.52,c=i?.19:-.226,u=s?n>2.02&&r()<.58?_i(t,([e,t])=>t-(x+c)-(e-v)*(S-.041)):_i(t,([e,t])=>e-D-(.55+.24*h)*(t-.5)):[t];for(let[e,t]of u.entries())Si(o,t,a*(1-e*.34),b+.134*(.5-e))}if(v>f&&m-l>1.28&&n>=1.15&&i){let e=t.at(v),r=(m-l)*.468;if(e.floor>=0&&[l,v-r*.5,v,v+r*.5,m].every(e=>{let n=t.at(e);return bi(n,i,.09)&&Ti(n,o)})){let t=.232+.406*(.5+.5*ui(v*3.1+s)),i=.04+.13*di(h),a=[[v-r,t+.035],[v-r*.84,t-i],[v+.36*r,t+.018],[v+r*.63,t+.108],[v+r*1.05,1],[v-r*.54,1]],c={...o,rng:pt(Math.round(e.x*73727+e.z*29873))},l=.036+.274*ui(v*1.86+s),u=r>1.17&&n>1.4&&h>.02?_i(a,([e,t])=>e-v-r*(.6*t-.16)):[a];for(let[e,t]of u.entries())Si(c,t,.415-e*.041,l-.166*e,!0);f=v+2.4+3.06*di(h)}}v>d&&v<a-.83&&(Ci(o,t.at(v),r()<.5?-1:1),d=v+3.8+5.4*r()),l=m,u=_}}function Ti(e,t){return t.limit(e.s)>.414&&t.offset([e.x,e.z],[e.nx,e.nz],e.floor)<.001}function Ei(e){return .34+.66*J(e,.31,1.41)}var{cols:Di,rows:Oi}=R,{sin:Y,cos:ki,min:Ai,max:ji}=Math,{clamp:Mi}=I,Ni=w,Pi={under:G(`#41401a`),ivy:G(`#64751d`),moss:G(`#9ca926`),grass:G(`#b6bf39`),reed:G(`#d8bf34`),tip:G(`#ecda53`)},Fi={under:G(`#285633`),ivy:G(`#518d39`),moss:G(`#77b043`),grass:G(`#90cf52`),reed:G(`#a8dd5d`),tip:G(`#c5ed76`)};function Ii(e){return Mi(.295+.39*Y(e.x*1.42+e.z*.66)+.29*ki(e.z*2.7-e.x*.74)+.31*Y(e.x*.62-e.z*.89)+.11*ji(0,e.nz-e.nx*.4),0,1)}function Li(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c}=e.jade?Fi:Pi,l=Math.ceil(t.length/n),u=-1;for(let n=0;n<=l;n++){let d=t.at(n/l*t.length),f=d.s,p=Ii(d),m=.096+.061*p+.047*Y(f*5)+.011*r(),h=Ai(.91*(d.y-d.floor),.148+.044*Y(f*12.7)+.077*Y(f*4.4)+r()*.064),g=o.clone().lerp(a,.44-.33*p).multiplyScalar(.82+.26*r()),_=s.clone().lerp(c,p*p*.61).multiplyScalar(.66+.26*r()),v=e.push(K(d,-.12-r()*.062,-.01),g);if(e.push(K(d,.013+.052*Y(f*4.1),.009+p*.013+.019*Y(f*4.85)),_),e.push(K(d,m,-.022-r()*.042),g),e.push(K(d,m+.014,-h*.83),g.multiplyScalar(.55)),e.push(K(d,.004,-h),i),n>0)for(let t=0;t<4;t++)e.quad(u+t,v+t,v+t+1,u+t+1);u=v}}function Ri(e,t,n,r,i,a,o,s){let c=i.clone().multiplyScalar(.73),l=e.push(t.clone().sub(i),a),u=e.push(t.clone().add(i),a),d=e.push(n.clone().sub(c),o),f=e.push(n.clone().add(c),o),p=e.push(r,s);e.quad(l,u,f,d),e.tri(d,f,p)}function zi(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c,tip:l}=e.jade?Fi:Pi,u=Ii(t),d=Y(t.x*3.47-t.z*2.35+.7*ki(t.x*5.2+t.z*6.4)),f=.5+.5*ki(t.z*5.91+t.x*5.19+1.15*Y(t.z*5.6-t.x*1.83)),p=u**1.5,m=.24+.76*f,h=.108+.043*m+.044*u+.026*n(),g=Y(5.9*t.s+2.7*d+1.6*f),_=Y(21.3*t.s+2.8*g),v=.057*g+.027*_,y=(.64+.47*n())*(.097+.232*m+.061*u),b=Ai(.89*(t.y-t.floor),y),x=.128*d-.039-.147*t.nz-.089*t.nx+.117*(n()-.5)+.101*g,S=.029+.06*f+.044*u+.046*(n()-.3)+.014*_,C=(.057+n()*.039)*(.96+.17*u+.06*_),w=a.clone().lerp(o,.28+.44*u),T=s.clone().lerp(l,p*(e.jade?.61:.67)).multiplyScalar(.67+.34*n()+.114*u),E=w.clone().lerp(s,.7).multiplyScalar(.76+n()*.25),D=w.clone().lerp(T,.15+.31*p),O=i.clone().lerp(w,.33+.19*u),k=(n,r,i,a,o)=>{let s=e.push(K(t,n,r-C*.15,i-a),o);return e.push(K(t,n+C*.17,r+.008,i+a),o.clone().multiplyScalar(.88+.21*u)),s},A=k(-.146-n()*.24,-.018,-x*.22,C*.84,E);k(-.006+v,S,.16*x+.027*_,C,T),k(h+.052+.41*v,-b*.2,x*.55+.035*_,C*.69,D),e.push(K(t,h+.071+.046*Y(t.s*16),-b,x+.046*g),O),e.quad(A,A+1,A+3,A+2),e.quad(A+2,A+3,A+5,A+4),e.tri(A+4,A+5,A+6);let j=.41+.24*d+.25*(n()-.5)+.29*g,M=ki(j),N=-Y(j),P=.14+.36*p+.14*n(),F=(r,i,a)=>{let s=K(t,-r,-.014),l=P*(.65+.54*n())*i,d=(.032+n()*.033)*i,f=.095*_+.076*g,m=s.clone().add(new Ni(l*(M*.45-N*f),S*.67,l*(N*.45+M*f))),h=s.clone().add(new Ni(M*l,.041+u*.128*n(),N*l)),v=o.clone().lerp(c,p*.79).multiplyScalar(.81+.3*n());Ri(e,s,m,h,new Ni(-N*d,a*d,M*d),E,v.lerp(T,.56),T)};F(.12+.22*n(),1,.35),n()<.94*r*p&&F(.21+.51*n(),.82,.21);let ee=.5+.5*Y(t.s*27.4+t.x*11-t.z*7),te=T.clone().lerp(l,.104+.17*ee);for(let n of[-1,1]){if(n===1?ee>.78*r:ee<1-.61*r)continue;let i=(.72+.35*ee)*n,a=new Ni(-t.nz*C*.29,.009,t.nx*C*.29),o=.52+.43*ee+.235*i,s=w.clone().lerp(T,.11+.27*ee);Ri(e,K(t,-.036+v,S*1.12,.032*i),K(t,h+.078+.4*v,-.064*b,x*.48+.055*i+.036*_),K(t,h+.122+.033*i,-b*o,x*1.07+.082*i+.05*g),a,te,T.clone().lerp(D,.24),s)}if(f>.48){let r=new Ni(-t.nz*C*.45,.032,t.nx*C*.45);Ri(e,K(t,.042+v,S*1.14,.018),K(t,h+.107,-.109*b,x*.49+.024*_),K(t,h+.143,-b*(.45+.56*n()),x*1.21+.085*d+.025*g),r,T,D,w.clone().lerp(i,.19))}}function Bi(e,t,n,r){let i=K(t,.074,-.039),a=G(e.jade?`#aff063`:`#c6d637`),o=G(e.jade?`#489437`:`#79a52a`),s=G(e.jade?`#204f25`:`#304418`);for(let c=0;c<5;c++){let l=(c-2)*.49+n()*.11-.04,u=r*(1.03-.42*l*l)*(.73+.49*n()),d=Math.sin(l*1.32),f=new Ni(t.nx,0,t.nz),p=new Ni(-t.nz,0,t.nx),m=f.clone().multiplyScalar(.65-.2*Math.abs(l)).addScaledVector(p,d*.83),h=p.clone().multiplyScalar(.93).addScaledVector(f,-d).normalize(),g=e=>i.clone().addScaledVector(m,u*(e+.36*Y(e*Math.PI))).addScaledVector(p,l*u*e*e*.31).add(new Ni(.047*e*e,u*(.59*e-1.42*e*e),0)),_=s.clone().lerp(o,.38+.32*n()),v=-1,y=-1;for(let t=0;t<=10;t++){let r=.9*(t/10)**.8,i=g(r),c=.017*u*(1-r*.79),l=e.push(i.clone().addScaledVector(h,-c),_),d=e.push(i.clone().addScaledVector(h,c),_);if(t&&e.quad(v,l,d,y),v=l,y=d,!(t<1||t===10))for(let t of[-1,1]){let i=g(r+(t>0?.022:0)),c=(.028+.175*Y((r+.1)*2.83))*(1-.22*r)*u,l=g(r+.104).addScaledVector(h,c*t),d=g(r+.064).addScaledVector(h,c*.67*t);d.y+=c*.22,l.y-=c*.069,d.addScaledVector(f,c*.28),l.addScaledVector(f,c*.18);let p=o.clone().lerp(a,.06+.71*n()).multiplyScalar((1-.56*r)*(.75+.17*t)),m=g(r+.052).sub(g(r)).normalize().multiplyScalar(u*(.062+.016*r)),v=e.push(i.clone().addScaledVector(m,-.42),s);e.push(d.clone().sub(m),p.clone().multiplyScalar(.52)),e.push(l,p.clone().multiplyScalar(.64)),e.push(d.clone().add(m),p.clone().multiplyScalar(.62)),e.push(i.clone().addScaledVector(m,.7),_),e.push(d.addScaledVector(f,.025*u),p.clone().multiplyScalar(1.38)),e.tri(v,v+1,v+5),e.tri(v+1,v+2,v+5),e.tri(v+2,v+3,v+5),e.tri(v+3,v+4,v+5),e.tri(v+4,v,v+5)}}}}function Vi(e,t,n,r,i,a,o){let{ivy:s,moss:c}=e.jade?Fi:Pi,l=G(e.jade?`#817a71`:`#553d3e`),u=G(e.jade?`#235331`:`#344522`),d=G(e.jade?`#ffedcd`:`#ffa261`),f=G(e.jade?`#fffef4`:`#ffa51f`),p=G(e.jade?`#fff5ce`:`#fbd656`);for(let m=.8+3.1*n();m<t.length-.51;m+=(3.1+4*n())/r){let r=t.at(m),h=r.y-r.floor;if(h<.71||r.floor<-.01||r.x<.6||r.z<.6||r.x>Di-.6||r.z>Oi-.6)continue;let g=a([r.x,r.z],[r.nx,r.nz],r.floor),_=.13*Mi(g/.38,0,1),v=(e,t,n)=>K(r,g+n-_,t-h,e),y=(e,t)=>{let n=v(e,0,t);return n.x>.05&&n.z>.05&&n.x<Di-.05&&n.z<Oi-.05&&Math.abs(i(n.x*2,n.z*2)/2-r.floor)<.012};if(![-.53,0,.53].every(e=>y(e,.24)&&y(e,.62)))continue;let b=n()<.5?-1:1,x=.106+.081*n();for(let t=0;t<3;t++){let i=t===0?0:t===1?-.22*b:.255*b,a=.3+.066*n(),s=x*(t===0?1:.4+.27*n()),c=v(i,0,a);o(c.x,c.z,r.floor,.165+1.57*s,187);let u=l.clone().lerp(d,.21+n()*.33),f=e.push(v(i-.046,s*1.14,a),u.clone().lerp(d,.44)),p=-1;for(let t=0;t<=6;t++){let n=t*Math.PI/3,r=ki(n)*s*1.32,o=Y(n)*s,c=u.clone().lerp(l,.24+.22*Y(n*2)),d=e.push(v(i+r,-.03,a+o),l);e.push(v(i+.78*r-.025,s*(.77+.22*ki(n*3)),a+.81*o),c),t&&(e.quad(p,d,d+1,p+1),e.tri(f,d+1,p+1)),p=d}}let S=-.19*b,C=v(S,0,.4);o(C.x,C.z,r.floor,.51,154);for(let t=0;t<17;t++){let t=S+.48*(n()-.5),i=(n()-.5)*.51,a=(.11+.22*n())*(1-Math.abs(i)),o=v(t+i*.54,.76*a,.42),l=v(t+i,.97*a,.415+.091*n()),d=new Ni(-r.nz,.29,r.nx).multiplyScalar(.034+n()*.027);Ri(e,v(t,-.018,.27),o,l,d,u,s,c.clone().multiplyScalar(.58+n()*.61))}if(n()<.66)for(let t=0;t<3;t++){let i=S+.16*(t-1),a=v(i,.16+.126*n(),.49),o=new Ni(-r.nz,0,r.nx),c=e.push(v(i-.016,-.014,.39),u);e.push(v(i+.016,-.014,.39),u),e.push(a.clone().addScaledVector(o,.011),s),e.push(a.clone().addScaledVector(o,-.011),s),e.quad(c,c+1,c+2,c+3);let l=e.push(a,p),d=new Ni(-r.nx*.75,.67,-r.nz*.75);for(let n=0;n<=10;n++){let r=n*Math.PI*.2+1.7*t,i=n%2?.031:.057,s=a.clone().addScaledVector(o,ki(r)*i).addScaledVector(d,Y(r)*i);s.y+=n%2?0:.012,e.push(s,n%2?f:p),n&&e.tri(l,l+n,l+n+1)}}}}function Hi(e,t,n,r){Li(e,t,.117/r,n);for(let i=.021;i<t.length;i+=(.062+n()*.081)/r)zi(e,t.at(i),n,r);for(let i=.73+n()*3.8;i<t.length-.41;i+=(6.8+n()*9.1)/r){let a=t.at(i);a.floor<-.97||Ai(a.x,Di-a.x,a.z,Oi-a.z)<1.36||a.y-a.floor<.72||n()>.88*r||Bi(e,a,n,Ai((a.y-a.floor)*.87,.77+n()*.56))}}var{cols:Ui,rows:Wi}=R,{abs:Gi,ceil:Ki,floor:qi,max:Ji,min:Yi,sqrt:Xi,round:Zi}=Math,Qi=4,$i=Ui*Qi,ea=Wi*Qi,ta=$i*ea,{smoothstep:na}=I,ra=1.65;function ia(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function aa(){let e=new Uint8Array(ta*4),t=new Uint8Array(e.length);for(let t=0;t<e.length;t+=4)e[t+2]=e[t+3]=128;t.set(e);let n=new g(e,$i,ea,r);n.name=`Whistlepine / pressure and nap`,n.magFilter=n.minFilter=C,n.needsUpdate=!0;let i=new(ta>65535?Uint32Array:Uint16Array)(ta),a=new Uint8Array(ta),o=0;function s(e){a[e]||(a[e]=1,i[o++]=e)}function c(){let t=new Uint8Array(e.length),n=new(ta>65535?Uint32Array:Uint16Array)(ta),r=0;function i(){for(;r;){let e=n[--r];t[e*4]=t[e*4+1]=0,s(e)}}function a(e,i,a,o,c,l,u,d,f){if(a<0)return;let p=Ji(0,qi((e-o-u)*Qi)),m=Yi($i,Ki((e+o+u)*Qi)),h=Ji(0,qi((i-c-u)*Qi)),g=Yi(ea,Ki((i+c+u)*Qi));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*$i+h,m=p*4;if(x&&Gi(x((h+.5)/Qi,(_+.5)/Qi)-a)>.12)continue;let g=(h+.5)/Qi-e,v=(_+.5)/Qi-i,y=Gi(g)-o+l,b=Gi(v)-c+l,S=Ji(y,0),C=Ji(b,0),w=Xi(S*S+C*C),T=Yi(0,Ji(y,b))+w-l,E=Zi(255*d*(1-na(T,-.045,u)));if(E<1||(t[m]||(n[r++]=p,s(p)),t[m+1]=Ji(t[m+1],Zi(f*(1-na(T,-.23,.29)))),E<=t[m]))continue;t[m]=E;let D=Yi(1,E/136)*127/Ji(.01,w);t[m+2]=128+Zi((g<0?-S:S)*D),t[m+3]=128+Zi((v<0?-C:C)*D)}}return{bytes:t,clear:i,stamp:a}}let l=c(),u=c(),d=c(),f=c(),p=[l,u,d,f],m=new(ta>65535?Uint32Array:Uint16Array)(ta),h=new Float32Array(ta),_=new Uint8Array(e.length),v=0;function y(){let r=!1;for(;o;){let n=i[--o],s=n*4;a[n]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of p)l=Ji(l,e[s+1]),e[s]>c&&(c=e[s],u=e[s+2],d=e[s+3]);(c!==t[s]||u!==t[s+2]||d!==t[s+3]||l!==e[s+1])&&(r=!0,e[s+1]=t[s+1]=l,t[s]=c,t[s+2]=u,t[s+3]=d,c<e[s]?(h[n]||(m[v++]=n),h[n]=ra,_[s]=e[s],_[s+2]=e[s+2],_[s+3]=e[s+3]):(e[s]=c,e[s+2]=u,e[s+3]=d,h[n]&&(h[n]=-1)))}r&&(n.needsUpdate=!0)}function b(r){if(!v||r<=0)return;let i=!1;for(let n=v-1;n>=0;n--){let a=m[n],o=a*4,s=h[a]=Ji(0,h[a]-r);s||(m[n]=m[--v]);let c=s/ra,l=c*c*(2-c);for(let n=o;n<=o+3;n++)if(n!==o+1){let r=Zi(t[n]+(_[n]-t[n])*l);e[n]!==r&&(e[n]=r,i=!0)}}i&&(n.needsUpdate=!0)}let x,S=(e,t)=>x?.(Yi(Ui-.001,Ji(0,e)),Yi(Wi-.001,Ji(0,t)))??0,w=[];function T(e){w=e,l.clear();for(let{kind:e,at:[t,n]}of w){if(e===`Lake`)continue;let[r,i]=e===`Base`?[Ee,Ee]:Se(e)??[.75,.75];l.stamp(t,n,S(t,n),r/2,i/2,.2,.53,1,247)}y()}let E=[],D=0,O=!1;function k(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=Zi(i.x*Qi/2)+Zi(i.z*Qi/2)*($i+1);E[n]!==e&&(E[n]=e,t=!0),n++}if(r!==D&&(D=r,O=!0),t||n!==E.length){E.length=n,d.clear();for(let e of E){let t=e%($i+1)/Qi,n=qi(e/($i+1))/Qi;d.stamp(t,n,S(t,n),.465,.465,.17,.51,1,242)}y()}}let A=!1,j=!1,M={bind(e){x=e,T(w),b(1/0)},begin:u.clear,prop(e,t,n,r,i){let a=r*.51;u.stamp(e,t,n,a,a,a,Yi(.51,.28+.16*a),Yi(1,i/178),0)},end:y,step(e,t,n,r){A||=(f.clear(),!0);let i=.125+.075*r;f.stamp(e/2,t/2,n/2,i,i,i,.31+.12*r,.84+.16*r,31+29*r)}};function N(){f.clear(),j=A=!1,O=D>0,y(),b(1/0)}function P(e,t=!1){return(e>0||O)&&(A||j)&&(A||f.clear(),j=A,A=!1,y()),O=!1,b(t?1/0:e),v>0}return{texture:n,pins:T,occupy:k,advance:P,sole:M,sampleFeet:e=>e>0||O?M.step:void 0,reset:N}}var oa=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${Oe.w}.,${Oe.d}.);
  const vec2 uTexel=1./(uBox*2.);
  #define uField flood
  #define uTime floodTime
  ${Ze}
  ${Xe}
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
`,{cols:sa,rows:ca}=R,{max:la,min:ua,sin:da,cos:fa,floor:pa}=Math,ma=class{roots=[];shapes=[];phases=[];bounds=new te;plant(e,t,n,r,i,a,o,s){this.roots.push(e,t,n,r),this.shapes.push(i,a,o,s);let c=1.12*e-.37*n+.66*da(n*1.67+e*.69),l=1.87*c+n*1.72;this.phases.push(da(c)*32767,fa(c)*32767,da(l)*32767,fa(l)*32767);let{min:u,max:d}=this.bounds;u.set(ua(u.x,e),ua(u.y,t),ua(u.z,n)),d.set(la(d.x,e),la(d.y,t),la(d.z,n))}batch(e,t,n){let r=new y;r.setIndex(e.idx),r.setAttribute(`position`,new i(e.pos,3)),r.setAttribute(`color`,new i(e.colour,3)),r.setAttribute(`normal`,new i(e.normals,3)),r.setAttribute(`tier`,new N(e.tiers,1)),r.setAttribute(`foot`,new i(e.feet,2)),r.setAttribute(`gustPhase`,new _(new Int16Array(this.phases),4,!0)),r.instanceCount=this.roots.length/4,r.setAttribute(`tuft`,new _(new Float32Array(this.roots),4)),r.setAttribute(`sweep`,new _(new Float32Array(this.shapes),4)),r.boundingBox=this.bounds.expandByScalar(1.3),r.boundingSphere=r.boundingBox.getBoundingSphere(new ie);let a=new P(r,t);return a.name=n,a.receiveShadow=!0,a.raycast=()=>{},a}},ha=class{pos=[];colour=[];normals=[];idx=[];tier=0;tiers=[];feet=[];footX=0;footZ=0;point(e,t,n,r,i,a){return this.feet.push(this.footX,this.footZ),this.tiers.push(this.tier),this.pos.push(e,t,n),this.colour.push(r,i,a),this.normals.push(-.05*r,1,.08*(i-.5)*r),this.pos.length/3-1}leaf(e,t,n,r,i,a,o,s){this.footX=e,this.footZ=t;let c=this.point(e,-.055,t-r*.79,0,0,o);this.point(e+.14*n,.12*i,t+r*.9,.1,1,o),s&&(this.point(e+.34*n,.68*i,t+.29*a-r*.94,.48,0,o),this.point(e+.43*n,.76*i,t+.33*a+r*.84,.58,1,o),this.idx.push(c,c+1,c+2,c+2,c+1,c+3));let l=this.point(e+n,i,t+a,1,.58,o);this.idx.push(l-2,l-1,l)}};function ga(){let e=new ha,t=pt(230167);for(let[n,r]of[[0,6,9,15],[3,12,5,10],[8,14,1,7],[2,4,11,13]].entries()){e.tier=n;for(let n of r){let r=pa(n/4),i=(n%4-1.5+.7*(t()-.5))*.46-.23,a=(r-1.5+.73*(t()-.5))*.46;e.leaf(i,a,.72+.55*t(),.072+.038*t(),.68+.46*t(),(t()-.5)*.27,.1+.81*t(),n===0||n===10)}}return e}function _a(){let e=new ha;function t(t,n,r,i,a){let o=e=>({x:t+r*e*(.24+.76*e),y:i*(1.75*e-.75*e*e)-.014,z:n+a*e}),s=-1;for(let t=0;t<=10;t++){let n=t*.1,r=o(n),i=.016-.009*n,a=e.point(r.x-i,r.y+i*.3,r.z,n,.24,2);if(e.point(r.x+i*.62,r.y-i*.6,r.z-i,n,.54,2),e.point(r.x+i*.62,r.y-i*.6,r.z+i,n,.9,2),s>=0)for(let t=0;t<3;t++){let n=(t+1)%3;e.idx.push(s+t,s+n,a+t,a+t,s+n,a+n)}if(s=a,t<7)continue;let c=t%2==0?1:-1,l=t===10?.84:1,u=c*l*(t===10?.033:.113),d=(t,i,a,o)=>e.point(r.x+t*l,r.y+i*l,r.z+u*a,n,o,3),f=d(0,0,0,.4);d(.084,.024,.72,.26),d(.108,.06,.48,1),d(.12,.022,.13,.73),d(.209,.025,.97,.61),e.idx.push(f,f+1,f+2,f,f+2,f+3,f+1,f+4,f+2,f+2,f+4,f+3)}}t(-.18,-.086,.81,.98,-.161),t(.014,.103,.9,.72,.122);for(let t=0;t<7;t++)e.leaf((t%3-1)*.14,(t-3)*.06,.54+.21*da(t*4.4),.04,.42+.14*fa(t*2),.12*da(t),.72,!0);return e}function va(e,t,n,r=!1){let i=new ma,a=new ma,o=r?128:112,s=r?88:75;for(let c=0;c<s;c++)for(let l=0;l<o;l++){let u=c*o+l,d=Math.imul(u+66,0x9e3779b1),f=pt(Math.imul(d^d>>>16,569420461)),p=(l+.5+.38*(f()-.5))*sa/o,m=(c+.5+.38*(f()-.5))*ca/s,h=e(p*2,m*2);if(h<=(r?.22:0)||!r&&h/2%.75!=0||t(p*2,m*2)!==`shelf`)continue;let g=h/2,_=(n,i)=>n>=0&&n<sa&&i>=0&&i<ca&&Math.abs(e(n*2,i*2)-h)<=(r?.127:0)&&t(n*2,i*2)===`shelf`,v=e=>_(p-e,m-e)&&_(p+e,m-e)&&_(p-e,m+e)&&_(p+e,m+e);if(!v(.21))continue;let y=.42*da(.74*p+.4*m)+.27*fa(1.59*m-.5*p)+.38*fa(.65*m-.52*p),b=.5+.24*da(.67*p+.84*m+2*y)+.26*fa(1.44*m-.57*p),x=.5+.5*da(3.2*(m+.4*p+y)+.56*da(1.8*p-m)),S=.49*b+.51*x,C=(.045+.038*S)*(.9+.2*f()),w=-.36+.245*y+.2*(f()-.5)+.07*da(p*2.7+m),T=(.91+.18*f())*(f()<.5?1:-1),E=v(.54)?.216+.021*S:v(.37)?.164:.099,D=fa(w),O=da(w);i.plant(p,g,m,C,E*D,E*O,T,S*.83+.17*f());let k=pa(c/8)*(o/8)+pa(l/8),A=Math.imul(k+141,0x7183bba3)>>>0;if(l%8!=1+A%6||c%8!=1+(A>>>8)%6||!v(.44)||v(1.62)&&f()>(r?.21:.135))continue;let j=.4+.23*f(),M=.47+.27*f(),N=p+j*1.27*D,P=m+j*1.27*O;_(N,P)&&_(N+.34*O,P-.34*D)&&_(N-.34*O,P+.34*D)&&(a.plant(p,g,m,M,j*D,j*O,T,.35+.65*f()),n(p,m,g,.33,82))}return{lawn:i,oats:a}}function ya(e,t){let n=t.matrixWorld.elements,r=e.matrixWorld.elements,i=t.projectionMatrix.elements,a=Math.abs(i[0]*r[0]);if(i[15]===1)return a;let o=Math.abs(n[13]-r[13]);return a*Math.abs(n[9])/la(.01,o)}var ba=`
  vec2 fieldSize=vec2(${sa}.,${ca}.);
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
  contactLight=${ia(`pad`,`push`)};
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
`,xa=`
  #include <project_vertex>
  // Use the vertex already projected by Three, not a second MVP product.
  float span=projectionMatrix[0][0]*length(modelMatrix[0].xyz)*length(sweep.xy)/max(gl_Position.w,.1);
  // Judge the pair of seedheads by their husks rather than their
  // much longer stems, or they look like lit pixels in the wide shot.
  fidelity=smoothstep(.003,.020,span*(tuft.w>.3 ? .49 : 1.))*clip*detail;
`;function Sa(e,t){return`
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
`}function Ca(e,t,n=!1,r=nt(n),i=!1){let a=aa();a.pins(e.pins);let o={value:0},s={value:null},c={value:0},l=new T({roughness:.92,side:2,vertexColors:!0}),u={value:new fe},d={value:new pe},f={value:4};l.name=`Whistlepine / velvet sward`+(n?` / jade`:``),l.customProgramCacheKey=()=>l.name+(i?` / sculpted`:``),l.onBeforeCompile=e=>{Object.assign(e.uniforms,{air:u,crosswind:d,pileLevel:f,flood:s,floodTime:c,pads:{value:a.texture},finishMask:{value:t},groundPigment:{value:$e()}});let o=`varying vec3 here; varying vec4 fiber; varying float fidelity; varying vec3 contactLight; varying float rootY;
`;e.vertexShader=o+oa+`attribute vec4 tuft, sweep, gustPhase; attribute float tier; uniform vec4 air; uniform vec2 crosswind;
attribute vec2 foot; uniform float pileLevel; uniform sampler2D pads;
`+e.vertexShader.replace(`#include <begin_vertex>`,ba).replace(`#include <project_vertex>`,xa),e.fragmentShader=o+`uniform sampler2D finishMask, groundPigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,Sa(n,r)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),Lr(e,!0,i)};function p(e,t,n){let{lawn:r,oats:a}=va(e,t,n,i);if(!r.roots.length)return;let s=r.batch(ga(),l,l.name),c=NaN;function p(e,t,n){let r=o.value;r!==c&&(u.value.set(.66*fa(1.95*r),-.66*da(1.95*r),.34*fa(3.2*r),-.34*da(3.2*r)),d.value.set(.073*fa(.8*r),.073*da(.8*r)),c=r);let i=ya(s,n),a=f.value=1+I.clamp((i-.043)/.019,0,3);s.geometry.setDrawRange(0,a<=1?18:a<=2?36:a<=3?48:60)}if(s.onBeforeRender=p,a.roots.length){let e=a.batch(_a(),l,`Whistlepine / seedheads`);e.onBeforeRender=p,s.add(e)}return s}return{plant:p,clock:o,flood:s,floodTime:c,footprint:a.texture,occupy:a.occupy,pins:a.pins,advance:a.advance,sole:a.sole,sampleFeet:a.sampleFeet,reset:a.reset,dispose:()=>{l.dispose(),a.texture.dispose()}}}var{cols:wa,rows:Ta}=R,{cos:Ea,sin:Da,round:Oa,max:ka,min:Aa,PI:ja}=Math,Ma={arch:[-5.49,5.49].map(e=>[e,0,1.24,1.3,.09]),aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,0,1.05,1.25,.09]),column:[[0,0,1.58,1.36,.1]],crescent:[[-2.67,0,1.46,1.38,.1],[.96,.44,.77,.71,.67],[-.24,.12,.52,.56,.47]],seawall:[[-.045,0,4.135,1.09,.1],[4.13,.32,.6,.77,.58]],turf:[[0,0,1.97,1.425,.14]],rock:[[-.48,-.22,1.16,.94,.87],[.88,.37,.9,.72,.68],[-1.34,.66,.48,.5,.46]],tree:[[0,0,.4,.4,.4],[-.65,.14,.53,.51,.5],[.68,.1,.414,.43,.4]],bush:[[-.65,-.26,.53,.4,.39],[.12,.39,.35,.3,.3]],buoy:[[-.33,0,.71,.68,.67],[.61,.12,.51,.51,.5]]},Na={Base:[0,0,Ee,Ee,.092],"Evac pylon":[0,0,1.45,1.05,.06],pylon:[0,0,1.025*.84,1.025*.84,.026],turret:[0,0,.8645,.8645,.023]},Pa=.32,Fa=.4,Ia=12;function La(e){let t=[],r=[],o=[],c=[],l=[];function u(e,n,i,a,s){t.push(e,n,i),o.push(0,1,0),r.push(a,s,0)}for(let[e,n,r,i,a,o]of[[-.083,.036,.51,.019,-.026,.24],[-.061,.014,.66,.022,-.003,.79],[-.031,.019,.88,.025,.022,.62],[.003,.008,1.1,.023,.024,.94],[.036,.021,.89,.028,.044,.48],[.077,.047,.55,.018,.051,.37]]){let s=t.length/3,d=.089-.034*o;u(e-i*.46,-.013,d,0,o),u(e+i*.54,-.007,d+.005,0,o),u(e+.21*a-i*.81,.52*r,.016+.54*n,.5,o-.18),u(e+.27*a+i*.78,.6*r,.02+.59*n,.56,o+.1),u(e+a,r,n,1,o),l.push(s,s+1,s+4),c.push(s,s+1,s+2,s+2,s+1,s+3,s+2,s+3,s+4)}let d=new y;d.setIndex([...l,...c]),d.setDrawRange(l.length,c.length),d.setAttribute(`position`,new i(t,3)),d.setAttribute(`color`,new i(r,3)),d.setAttribute(`normal`,new i(o,3));let f=new a(new Float32Array(Ia*e),Ia);return f.setUsage(n),d.setAttribute(`bunch`,new s(f,4,0)),d.setAttribute(`comb`,new s(f,4,4)),d.setAttribute(`age`,new s(f,4,8)),d.instanceCount=0,d.boundingBox=new te(new w,new w(wa,8,Ta)),d.boundingSphere=d.boundingBox.getBoundingSphere(new ie),{g:d,data:f,wide:l.length,near:c.length}}var Ra=`
  vec2 normalOut=comb.xy;
  vec2 along=vec2(-normalOut.y,normalOut.x);
  float tip=color.r;
  float t=clamp((seatTime-age.x)/${Pa},0.,1.);
  float spring=t*(1.-t);
  float contact=age.y<0.?1.:1.-smoothstep(0.,${Fa},seatTime-age.y);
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
`;function za(e,t,n,r,i,a=!1){let o=new T({roughness:.92,side:2,vertexColors:!0});return o.name=`Whistlepine / gathered velvet`+(r?` / jade`:``),o.customProgramCacheKey=()=>o.name+(a?` / sculpted`:``),o.onBeforeCompile=o=>{Object.assign(o.uniforms,{breeze:e.clock,flood:e.flood,floodTime:e.floodTime,seatTime:i,finishMask:{value:t},groundPigment:{value:$e()},pads:{value:e.footprint}}),o.vertexShader=`varying vec3 here; varying vec2 fleece; varying float rootY;
`+oa+`
      attribute vec4 bunch, comb, age;
      uniform float seatTime, breeze;
    `+o.vertexShader.replace(`#include <begin_vertex>`,Ra),o.fragmentShader=`varying vec3 here; varying vec2 fleece; varying float rootY;

      uniform sampler2D finishMask, groundPigment, pads;
    `+o.fragmentShader.replace(`#include <color_fragment>`,`
      vec2 p=here.xz;
      ${n}
      vec2 uvPad=p/vec2(${wa}.,${Ta}.);
      vec4 pressure=texture2D(pads,uvPad);
      vec2 napDir=(pressure.ba*255.-128.)/127.;
      float raised=smoothstep(.03,.93,fleece.x);
      vec3 turf=diffuseColor.rgb*${ia(`pressure`,`napDir`)};
      turf*=1.+raised*(.38*(fleece.y-.58)-.19);
      turf=mix(turf,${r?`vec3(.42,.82,.16)`:`vec3(.46,.69,.047)`},raised*(.12+.31*fleece.y));
      diffuseColor.rgb=turf;
    `).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),Lr(o,!0,a)},o}function Ba(e,t,n,r,i,a,o,s,c=!1){let l=e(r*2,i*2)/2,u=[];if(l<=0||r<0||i<0||r>=wa||i>=Ta)return u;let d=Ea(a),f=Da(a),p=(n,r)=>n>=0&&n<wa&&r>=0&&r<Ta&&t(n*2,r*2)===`shelf`&&Math.abs(e(n*2,r*2)-l*2)<=(c?.096:0),m=pt(Math.imul(Oa(r*311),40777)^Oa(i*1293));for(let[t,a,h,g,_]of n){let n=r+(t*d+a*f)*o,v=i+(a*d-t*f)*o,y=(h-_)*o,b=(g-_)*o,x=_*o,S=x*ja*.5;for(let t=0;t<4;t++){let r=[1,0,-1,0][t],i=[0,1,0,-1][t],a=t%2?y:b,o=t%2?b:y,h=2*a+S;if(h<.01)continue;let g=ka(1,Oa(h/.176)),_=h/g;for(let t=0;t<g;t++){let h=_*(t+.37+.26*m()),g=ka(0,h-2*a)/x,y=r*Ea(g)-i*Da(g),b=i*Ea(g)+r*Da(g),S=Aa(h,2*a)-a,C=o*r-S*i+y*x,w=o*i+S*r+b*x,T=n+C*d+w*f,E=v+w*d-C*f,D=y*d+b*f,O=b*d-y*f,k=m()*ja*2,A=.79+.35*m(),j=(m()-.5)*.088+.058*(-O-.36*D),M=.36+.56*(.5+.24*Da(T*8.92+E*5.7)+.26*Da(E*9.7-T*11.3))+.29*m(),N=s*M*(1+.3*(1.3-M));p(T,E)&&p(T+.16*D,E+.16*O)&&p(T+.14*D-.14*O,E+.14*O+.14*D)&&p(T+.14*D+.14*O,E+.14*O-.14*D)&&u.push(T,c?e(T*2,E*2)/2:l,E,N,D,O,Aa(1.13,_/.18)*(.84+.32*m()),j,0,-1,k,A)}}}return u}function Va(e,t,n,r,i,a,o,s=!1){let c={value:0},l=za(e,n,o,a,c,s),u=La(512),d=!1,f=1/0,p=0,m=!0,h=new P(u.g,l);h.name=l.name,h.receiveShadow=!0,h.visible=!1,h.raycast=()=>{},h.onBeforeRender=(e,t,n)=>{let{g:r,wide:i,near:a}=u;ya(h,n)<.055?r.setDrawRange(0,i):r.setDrawRange(i,a)};let g=new Map,_=new Map,v=new Map,y=[v,g,_];function b(e,t){let n=new Set,a=c.value;t((t,o,c,l,u,f,h)=>{if(!o)return;n.add(t);let g=e.get(t);if(g&&g.until<0)return;let _=g?.sites??Ba(r,i,o,c,l,u,f,h,s);e.set(t,{sites:_,since:m?a-Pa:a,until:-1}),m||(p=a+Pa),d=!0});for(let[t,r]of e)r.until<0&&!n.has(t)&&(m?e.delete(t):(r.until=a,f=Aa(f,a+Fa)),d=!0)}function x(t){e.pins(t),b(g,e=>{for(let{kind:n,at:[r,i]}of t)(n===`Base`||n===`Evac pylon`)&&e(n+`:`+r+`:`+i,[Na[n]],r,i,0,.5,n===`Base`?.174:.127)})}function S(e){b(_,t=>{for(let{kind:n,at:[r,i],yaw:a,lift:o,scale:s}of e)!Ma[n]||o>.035*s||o<-.22*s||t([n,r,i,a,s].join(`:`),Ma[n],r,i,a*ja/180,s/2,Aa(.175,.145*s))})}let C=[];function w(t){e.occupy(t);let n=0,r=!1;for(let e of t){if(e.kind===`hq`||e.motion&&(e.motion.phase===`jump`||e.motion.lift>.03))continue;let t=(e.x+wa*2*e.z)*2+Number(e.kind===`turret`||e.kind===`water`);C[n]!==t&&(C[n]=t,r=!0),n++}(r||n!==C.length)&&(C.length=n,b(v,e=>{for(let t of C){let n=Math.floor(t/2),r=t%2?`turret`:`pylon`;e(String(t),[Na[r]],n%(wa*2)/2,Math.floor(n/(wa*2))/2,0,.5,r===`turret`?.118:.133)}}))}function T(){let e=0;for(let t of y)for(let n of t.values())e+=n.sites.length/Ia;e>u.data.count&&(u.g.dispose(),u=La(2**Math.ceil(Math.log2(e))),h.geometry=u.g);let{g:t,data:n}=u,r=0;for(let e of y)for(let t of e.values()){n.array.set(t.sites,r);for(let e=r;e<r+t.sites.length;e+=Ia)n.array[e+8]=t.since,n.array[e+9]=t.until;r+=t.sites.length}h.visible=e>0,t.instanceCount=e,n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0),d=!1}function E(e,t=!1){if(t||f<=e){f=1/0;for(let n of y)for(let[r,i]of n)i.until>=0?t||e>=i.until+Fa?(n.delete(r),d=!0):f=Aa(f,i.until+Fa):t&&i.since>e-Pa&&(i.since=e-Pa,d=!0);t&&(p=0)}d&&T()}function D(t,n=!1){let r=e.advance(t,n),i=c.value+=ka(0,t);return m=n||t<=0,E(i,m&&d||n&&(p>0||f<1/0)),r||p>i||f<1/0}return x(t),{...e,mesh:h,pins:x,place:S,occupy:w,advance:D,reset:()=>{e.reset(),E(c.value,!0)},dispose:()=>{l.dispose(),e.dispose()}}}var{cols:Ha,rows:Ua}=R,{hypot:Wa,ceil:Ga,min:Ka,max:qa}=Math,Ja=()=>0;function Ya(e,t,n,r){let i=ge(n),a=[],o=0;function s(){a.length>1&&r.push({rim:new si(a),tier:n}),a=[]}for(let n=1;n<t.length;n++){let r=t[n-1],c=t[n],l=ye(r,c);if(l<1e-5)continue;let u=(c[1]-r[1])/l,d=(r[0]-c[0])/l,f=Ga(l/.14);for(let t=0;t<f;t++){let[n,p]=ve(r,c,(t+.5)/f),m=n+.043*u,h=p+.043*d,g=m<0||m>Ha||h<0||h>Ua?-1.35:e(m*2,h*2)/2,_=e=>{let[t,n]=ve(r,c,e/f);return{x:t,z:n,nx:u,nz:d,y:i,floor:g,s:o+l*e/f}},v=a.at(-1);if(v&&(v.nx*u+v.nz*d<.83||Math.abs(v.floor-g)>.39)&&s(),i-g<.19)s();else{if(!a.length)a.push(_(t));else if(v){let e=Wa(v.nx+u,v.nz+d);v.nx=(v.nx+u)/e,v.nz=(v.nz+d)/e}a.push(_(t+1))}}o+=l}s()}function Xa(e,t,n,r){let i=G(`#ffedc8`),a=G(n.jade?`#9b7955`:`#954f38`),o=G(n.jade?`#e7c696`:`#e99b67`),s=G(`#fff9dc`).multiplyScalar(1.16);for(let c of[`left`,`right`]){let l=c===`left`?`right`:`left`,u=[0];for(let e=1;e<t.length;e++){let n=ye(t[e-1][c],t[e][c]);u.push(u[e-1]+n)}let d=u.at(-1);if(d<1e-4)continue;let f=d/qa(1,Math.round(d/1.44)),p=[],m=-1,h=()=>{p.length>1&&r.push({rim:new si(p),tier:0,road:!0}),p=[]};for(let r=0;r<t.length;r++){let g=t[r],_=g[c],v=g[l],y=ye(_,v);if(y<.001){h(),m=-1;continue}let[b,x]=_,S=(b-v[0])/y,C=(x-v[1])/y,T=ge(De(e,[b+S*.04,x+C*.04]));g.y-T>.12?p.push({s:u[r],x:b,z:x,nx:S,nz:C,y:g.y,floor:T}):h();let E=t[r-1]??g,D=u[r-1]??0,O=e=>{let t=(e-D)/(u[r]-D||1),p=ve(E[c],_,t),h=ve(E[l],v,t),b=E.y+(g.y-E.y)*t,x=(t,r,i)=>{let[a,o]=ve(p,h,t);return n.push(new w(a,b+r,o),i,e,t*y)},S=Ka(e,d-e),C=I.smoothstep(S,0,.62),T=Math.abs(e-f*Math.round(e/f)),O=1-I.smoothstep(T,.005,Ka(.032,.19*f)),k=.006+C*Ka(.146,.039*y)*(1-.26*O),A=.973+.044*Math.sin(37*Math.floor(e/f)),j=i.clone().multiplyScalar(A).lerp(a,.63*O),M=s.clone().lerp(o,.79*O),N=o.clone().multiplyScalar(c===`right`?.93:.75).lerp(a,.58*O),P=x(.031,.002,a);if(x(.035,k*.8,N),x(.043,k*.972,M),x(.048,k,j),x(.082,k,j),x(.09,k*.955,M),x(.096,k*.78,N),x(.099,.002,a),m>=0)for(let e=0;e<7;e++)n.quad(m+e,P+e,P+e+1,m+e+1);m=P};for(let e=Math.max(1,Math.floor(D/f));e*f<u[r]+.032&&e*f<d-.001;e++){let t=Ka(.032,f*.19);for(let n of[e*f-t,e*f,e*f+t])n>D+1e-4&&n<u[r]-1e-4&&O(n)}(!r||u[r]>D+1e-4)&&O(u[r])}h()}}function Za(e,t,n=xe(e).quarryShelf,r=!1){let i=e.stamps.some(e=>e.flare),a=i?xe(e,!1,!1).quarryHeight:t,o=i?Ce(e):void 0,{tex:s,contact:c,shadeProps:l,floorAt:u}=mt(t),d=nt(r),f=Va(Ca(e,s,r,d),e.pins,s,t,n,r,d);return f.sole.bind(u),{key:r?`orchard-jade-v1`:`whistlepine-v4`,mask:s,pigment:$e(),footprint:f.footprint,turf:f,shadeProps:e=>{f.sole.begin(),l(e,f.sole.prop),f.sole.end(),f.place(e)},paint:d+`
      vec4 pressure=texture2D(footprint,p/vec2(${Ha}.,${Ua}.));
      // A soft change of sheen, not a second shadow. It remains readable
      // when the individual blades recede at the strategy camera distance.
      if(here.y>.01){
        vec2 napDir=(pressure.ba*255.-128.)/127.;
        diffuseColor.rgb *= ${ia(`pressure`,`napDir`)};
      } else diffuseColor.rgb *= 1.-vec3(.51,.42,.27)*pressure.g;
    `,walls:tt(!1,r),road:tt(!0,r),laneUV:!0,detail(i,s){let l=new m,u=new oi(!0,r),d=new oi(!1,r);l.name=(r?`Orchard Jade`:`Whistlepine`)+` / contour relief`;let p=[];for(let{tier:e,polygons:t}of i)if(!(e<=0))for(let n of t)for(let t of n)Ya(a,t,e,p);for(let t of s)Xa(e,t,u,p);let h=qa(.12,Ka(1,370/(p.reduce((e,t)=>e+t.rim.length,0)||1)));for(let{rim:e,tier:n,road:r}of p){let i=e.path[0],a=Math.round(i.x*18223+i.z*52089+n*78897),s=o&&!r?(e,t,r)=>o(e,t,n,r):Ja;if(wi(u,e,s,pt(a),r?void 0:{heightAt:t,contact:c}),!r){if(Hi(d,e,pt(a+2297),h),o)for(let t=.08;t<e.length;t+=.18){let n=e.at(t);if(n.floor<-.01)continue;let r=s([n.x,n.z],[n.nx,n.nz],n.floor);r>.03&&c(n.x+n.nx*r,n.z+n.nz*r,n.floor,.57,Ka(111,r*131))}Vi(d,e,pt(a+5327),h,t,s,c)}}u.count&&l.add(u.mesh()),d.count&&l.add(d.mesh());let g=f.plant(t,n,c);return g&&(g.add(f.mesh),l.add(g)),l}}}function Qa(){return new x({name:`Tidecut · mineral wash`,fog:!0,uniforms:A.clone(F.fog),vertexShader:`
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
    `})}var{sin:X,cos:$a,PI:eo}=Math,{lerp:to,smoothstep:no}=I,ro=eo*2,io=-2.8,ao=(e,t)=>Math.sign(e)*Math.abs(e)**+t,oo={x:8.5,y:9,z:-10,width:7.5},so=class{xyz=[];bed=[];tris=[];add(e,t,n,r,i=!1){let a=this.xyz.length/3;for(let o=0;o<e;o++)for(let e=0;e<t;e++){let[s,c,l,u,d,f]=r(o,e*ro/t);if(this.xyz.push(s,c,l),this.bed.push(u,d,n,f),!o)continue;let p=a+(o-1)*t+e,m=a+(o-1)*t+(e+1)%t;i?this.tris.push(p,m,p+t,m,m+t,p+t):this.tris.push(p,p+t,m,m,p+t,m+t)}if(!i){let n=a+(e-1)*t;for(let e=1;e<t-1;e++)this.tris.push(n,n+e+1,n+e)}}mesh(e,t){let n=new O;n.setAttribute(`position`,new i(this.xyz,3)),n.setAttribute(`bed`,new i(this.bed,4)),n.setIndex(this.tris),n.computeVertexNormals(),n.computeBoundingSphere();let r=new P(n,t);return r.name=e,r}},co=[[8,-3,21.2,-3,-14.1,3.8],[9,2.5,21.5,.4,-14,3.6],[11,6.7,23.8,4,-13.6,3.5],[15,10.2,26.4,7.3,-13.2,3.7],[19,12.6,29.5,9.7,-12.9,3.5],[24,15.1,33.2,11.9,-12.4,3.4],[31,17.5,37,13.3,-12.1,3.1],[39,19.5,41,13.9,-11.4,3],[45,19.6,45,13.3,-11.1,2.95],[50,18.3,48,11.8,-10.9,3.1],[53,15.7,50,9.5,-11,3.3],[55,11.7,51,6.4,-12.1,3.2],[55,6.8,50,3.1,-13.4,3.1],[56,1.8,48,-.6,-14.1,3.35],[58,-3,45,-3,-14.4,3.9]],lo=[[90,-3,96,-3,-17,2.5],[90.5,1.9,96,.1,-17,2.4],[92,4.9,97,3.1,-17,2.3],[95,6.4,98,4.4,-16.5,2.1],[99,7.9,100,4.9,-16,1.9],[103,9.1,102,4.2,-16,1.8],[105,8.5,103,3.1,-16.2,1.95],[106,4,104,.5,-16.6,2.05],[108,-3,104,-3,-17.2,2.35]];function uo(e,t,n,r){let i=(t.length-1)*4,a=t===co,o=a?36:24,s=e=>new M(t.map(t=>new w(t[e],t[e+1],t[4]))).getPoints(i),c=s(0),l=s(2);e.add(i+1,o,n,(e,n)=>{let o=e/i,s=Math.min(t.length-2,Math.floor(e/4)),u=to(t[s][5],t[s+1][5],e/4-s),d=.5+.5*ao($a(n),.84),f=ao(X(n),.81),p=.45*X(o*27+f*1.6)+.29*X(11*o-2*n)+.26*X(47*o+n),m=.29*p+.14*$a(o*23-4*n),{x:h,y:g,z:_}=l[e].clone().lerp(c[e],d),v=no(o,.145,.255)*(1-no(o,.68,.81)),y=.142+.046*p-.203*Math.exp(-((o-.41)**2)/.0048),b=d-1+y-(1-v)*.5,x=no(b,-.042,.016),S=.27*x-.09*Math.exp(-((b+.054)**2)*450),C=.97*d+.126*$a(11*o-2.7*d)+.056*p+.063*f+.046*X(33*o+3*d),w=.765+.235*no(d,.09,.43)-.17*Math.exp(-((b+.039)**2)*700),T=a?Math.max(0,g-4):0,E=r?h*r.span+r.east:h,D=g+m+x*.21-.35*T,O=_+(u+m+S)*f-.15*(1-d)-.53*T;return[E+m,r?(D-et)*r.rise+et:D,O+(r?.forward??0)*T,C,b,w*(a?po(E,g,_,void 0,r?.cliffs):1)]},!0)}var fo=[[-1,1.14],[.02,1.07],[.18,1.01],[.3,.99],[.53,.968],[.61,.96],[.76,.901],[.85,.87],[.89,.873],[.925,.925],[.964,.904],[1,.821],[1.035,.63],[1.054,.31],[1.057,.07]];function po(e,t,n,r,i=go){let a=0;for(let o of i){if(o===r||t>=o[4])continue;let i=(e-o[0])/o[2],s=(n-o[1])/o[3],c=1-no(i*i+s*s,.69,1.58);a=Math.max(a,c*no(o[4]-t,0,3.4))}return 1-.225*a}function mo(e,t,n=go){let[r,i,a,o,s,c,l,u=0,d=`grass`]=t,f=r*.63+i*.93,p=Math.min(1,a/3,o/3),m=$a(c),h=X(c),g=d===`grass`,_=p<.8?12:u>.3?20:32,v=g?fo:[[-1,1.24],[.03,1.01],[.42,.85],[.79,.65],[.96,.43],[1,.09]];e.add(v.length,_,u,(e,c)=>{let[p,_]=v[e],y=.08*X(3*c+f)+.038*X(5*c+f*2+p*.65)+.021*X(7*c-1.6*p),b=.022*X(8*c+f)*X(9*p+f),x=g&&s<5?.3:0,S=_*(1+y+b)*(1-x*Math.max(0,p)),C=a*S*ao($a(c),.83),w=o*S*ao(X(c),.83),T=C/a,E=.5*X(5*c+f)+.3*X(7*c-f)+.2*$a(11*c),D=.102*X(c*2+p*1.5+f)-.04*X(c*4+p*2),O=no(p,.72,1.04),k=p+p*(T*l+.053*X(3*c+f)*_+(1-O)*D-O*_*.027*E),A=(g?1-.22*Math.exp(-((p-.865)**2)*470):1)+.033*E,j=g?p-.918+.032*E:d===`pebble`?3:-1,M=r+C*m-w*h+.045*a*p*X(f),N=e===0?io:-1.05+(s+1.05)*k,P=i+C*h+w*m+.06*o*p*$a(f);return[M,N,P,p+.124*T+.094*X(2*c+f+p*1.5)+.025*E,j,A*(u>.2?1:po(M,N,P,t,n))]})}function ho(e,t){let{x:n,y:r,z:i,width:a}=t,o=a/2+.24,s=r-.15,c=[[io,.8,1.06],[1,.07,1.04],[s-.5,-.35,1],[s-.15,-.32,1],[s,-.35,.97],[s,-.63,.93]];e.add(c.length,16,0,(e,t)=>{let[r,a,l]=c[e],u=ao($a(t),.12),d=ao(X(t),.12);return[n+u*o*l,r,i+a+(d-1)*9*.5,r/s-.1,-1,.86]})}var go=[[-5.65,-17.75,9.33,8.35,12.3,.12,-.05],[1.52,-14.4,3.26,5.85,9.54,-.07,-.06],[14.9,-15.1,2.8,6,10.2,.09,-.06],[5,-25.5,17,7.3,15.2,.12,-.16],[-15.6,-13.9,11.7,10.3,17,.14,-.29],[-13.65,-2.6,6.45,10.6,9.5,-.17,-.27],[-18.3,9,10.4,13.1,12.9,-.08,.02],[-17.2,20.2,8.4,11.5,9.25,.25,-.086],[-27.5,4.2,11.5,24.5,18.7,-.18,.12],[-20.5,28.2,8.6,8.4,4.75,.29,-.16],[57.9,-15.9,3.3,3.9,5.1,-.2,-.25,.04],[51.96,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[55.4,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[58.9,-13.6,2,2.1,1.6,-.2,-.2,.05,`stone`]],_o=[[79,-17.5,3.15,2.85,2.45,.19,-.24,.32],[81.1,-17.1,1.91,2.11,1.25,-.15,-.13,.32,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[35.3,-27.1,3.48,2.93,1.84,.15,.13,.41],[59,-37,6.1,4.1,3.1,.02,-.21,.43],[87,-37,2.9,3.25,2.4,.1,-.11,.48],[20.4,-31,9.6,6.8,6,-.19,-.22,.39],[-19,-34,24,16,21,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]];function vo(e){let t=[[io,1.06],[-1.05,1],[-.93,.958],[-.74,.905],[-.51,.844],[-.15,.713],[.42,.51],[.72,.34],[.86,.09]];e.add(t.length,80,0,(e,n)=>{let[r,i]=t[e],a=55+29*X(n);return[-27+(14.36+1.08*$a((a-42)*.38)+9.5*no(a,59,80))*ao($a(n),.54)*i,r,55+(a-55)*i,1-i,2,1]})}var yo=[[-24,68.9,10.7,8.1,3.76,.18,-.15],[-9.9,43,1.16,1.18,-.19,.31,.16,0,`pebble`],[-8.35,48.6,2.19,1.65,.43,.6,-.21,0,`pebble`],[-8.23,53.3,1.14,.91,-.36,-.23,.04,0,`pebble`],[-10.19,55.8,.74,.56,-.58,.54,-.27,0,`pebble`],[-7.74,61.1,1.66,1.3,.06,.62,.18,0,`pebble`]];function bo(e=Qa(),t,n=!0){let r=new m;r.name=`Tidecut coast`;let i=t?.lip??oo;r.userData.tidecutLip={...i};let a=new so;uo(a,co,0,t),r.add(a.mesh(`Great arch`,e));let o=new so;ho(o,i);let s=t?.cliffs??go;for(let e of s)mo(o,e,s);r.add(o.mesh(`Cascade cliffs`,e));let c=new so;n&&uo(c,lo,.36);for(let e of t?.islands??_o)mo(c,e,s);if(r.add(c.mesh(`Distant arcades`,e)),n){let t=new so;vo(t);for(let e of yo)mo(t,e,s);r.add(t.mesh(`Golden strand`,e))}return r}var{sin:xo,cos:So,min:Co,max:wo,hypot:To,PI:Eo}=Math,{lerp:Do,clamp:Oo}=I,ko=[[0,6,9,20,26,34,37,44,55,60],[0,10,14,21,30,34,44,51,60,64,69,82,88,96],[0,9,14,19,30,33,40,52,60],[0,7,18,23,37,44,48,55,65,68,76,80,89,96]],Ao=[[[8,7.2,2.1],[29,13,2.9],[42,4,1.52],[53,8,2.2]],[[8.9,10,2.36],[19,4.7,1.23],[27,10.45,3.07],[33,4.9,2.15],[48,18.75,3.22],[57.5,7.2,1.07],[71,8.5,2.87],[85,5.6,1.5]],[[5,5,1.51],[16,8,2.28],[34,13,2.68],[51,6,1.61]],[[8,11,2.1],[26,7.3,2.74],[42,4.9,1.53],[57,14,3.19],[70,6,1.46],[82,9,2.42]]],jo=[[16,45],[14,36.5,65,88.4],[23,47],[16,33,72]];function Mo(e,t,n,r){let i=(e,n)=>new L(t?n:e),a=i(6369090,8416349),o=i(8602713,0xb19982),s=i(0xb75b40,0xd3b697),c=i(0xe17a46,0xf0d8bc),l=i(0xffb978,0xfff2d6),u=i(0xffda90,0xfffaeb),d=i(7832358,4363052),f=i(0xdac547,0x9aca34),p=i(5329186,1925168),m=i(0xffe682,0xfffbed).multiplyScalar(1.47),{w:h,d:g}=Oe,_=[[0,0],[0,g],[h,g],[h,0]];for(let[t,i]of ko.entries()){let[h,g]=_[t],[v,y]=_[(t+1)%4],b=new w(v-h,0,y-g).normalize(),x=new w(-b.z,0,b.x),S=(e,t,n)=>new w(h+b.x*e+x.x*t,n,g+b.z*e+x.z*t),C=x.dot(r),T=b.dot(r),E=pt(58614+t*214751),D=E()*Eo*2,O=(t,n,r)=>e.point(t,n,.016,-2-r),k=i.map((e,t)=>t===0||t===i.length-1?0:Co((e-i[t-1])*.64,1.25+1.57*E()+.54*xo(e+D))),A=e=>1.06+.38*xo(.32*e+D)+.27*xo(.61*e+1.39),j=(e,t)=>S(e,Do(-.13,A(e),t),-.556-3.98*t-.24*(.52+.47*xo(.46*e+D))*(1-t));function M(t,n,r,i){let d=t[0],f=t[3],p=(d[0]+f[0]+t[1][0]+t[2][0])*.25,m=(d[1]+f[1]+t[1][1]+t[2][1])*.25,h=E(),g=Oo(.65+.45*C+r*.51+.22*(E()-.5),.065,1),_=o.clone().lerp(s,Oo(g*1.35,0,1)).lerp(c,g**2).multiplyScalar(.82+.26*E()),v=e=>_.clone().lerp(o,.55*wo(0,(e-.44)/.56)).lerp(a,.35*wo(0,1-e*6)),y=.17*(E()-.41),b=(e,t)=>n+.18*t+Oo(y*(e-p),-.27,.27),S=O(j(p,m).addScaledVector(x,b(p,m)+.084),v(m),h);for(let n=0;n<4;n++){let[r,c]=t[n],[d,f]=t[(n+1)%4],y=(f-c)*3.98,C=d-r,w=To(C,y),D=Oo((C*.89-T*y)/w,0,1),k=n===0,A=k?.74+.22*g:D*.54,M=Oo(.89+.22*(C-y*T)/w+.12*(E()-.42),.46,1.32),N=k?_.clone().lerp(l,A).multiplyScalar(1.02):o.clone().lerp(s,.34+D*.6),P=w>2.65?[0,.28+.44*E(),1]:[0,1],F=-1;for(let t of P){let n=t===0||t===1,o=Do(r,d,t),g=Do(c,f,t),_=.5+.5*xo(o*26.7+g*7.9+h*3.1),y=(n?.064:.052)+.052*_,C=Do(o,p,y),w=Do(g,m,y),T=(n?.154:.035)*(.36+.84*_),E=j(C,w).addScaledVector(x,b(C,w)-T),D=j(o,g),k=D.clone().addScaledVector(x,wo(.045,b(o,g)-.18-T)),P=O(D,(g===0?s:a).clone().multiplyScalar(.82),h);O(k,N.clone().multiplyScalar(.79+.17*_),h),O(E,N.clone().lerp(u,A*(n?.47:.82)).multiplyScalar(.9+.15*_),h),O(E,v(w).multiplyScalar(M*(n?.93:1.04)).lerp(l,(i?.25:.12)*A),h),F!==-1&&(e.join(F,P,P+1,F+1),e.join(F+1,P+1,P+2,F+2),e.tris.push(S,F+3,P+3)),F=P}}}for(let t=1;t<i.length;t++){let r=i[t-1],o=i[t],c=O(S(r,0,-.55),s,0);O(S(o,0,-.55),s,0),O(S(o,.39,n-1.6),a,0),O(S(r,.39,n-1.6),a,0),e.join(c,c+1,c+2,c+3);let l=e=>[r-e*k[t-1],e],u=e=>[o-e*k[t],e],d=1.04+.48*xo(D+t*1.62)+.48*E(),f=.56*xo(r*.47+D)+.18*(E()-.5);if(o-r<4.2||E()<.34)M([l(0),u(0),u(1),l(1)],d,f,!1);else{let e=.29+.42*E(),t=(E()-.32)*.65,n=Oo(e+t,.19,.85),r=Oo(e-t,.16,.84),i=E()<.72;M([l(0),u(0),u(r),l(n)],d*(i?.53:1),f-.35,!1),M([l(n),u(r),u(1),l(1)],d*(i?1.18:.57),f+.32,!0)}}let N=pt(t*93+9158);for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t]-n,a=N(),d=r*(.45+.53*N()),f=n+d*.43+(r-d)*N(),p=.72+N()*1.08,m=N()-.34,h=s.clone().lerp(c,.46+.49*N()),g=0;for(let t of[0,.16,.53,.9,1]){let n=f+(t-.5)*d,r=t===0||t===1,i=p*(r?.18:.75+.22*N()),s=.57+.23*N()+.43*(1-t)*m+(r?.37:0),_=O(S(n+.17,-.05,-.563),h,a);if(O(S(n+.08,i,-s),h.clone().lerp(l,r?.05:.54),a),O(S(n,i+.04,-s-.054),c.clone().lerp(u,r?.07:.66),a),O(S(n-.115,i+.13,-s-.177),h,a),O(S(n-.81,.23,-s-1.04),o,a),g)for(let t=0;t<4;t++)e.join(g+t,_+t,_+t+1,g+t+1);g=_}}function P(t,i,a,d,f,p){let m=E(),h=.79+.23*E(),g=.36*E(),_=f-n>1.3?1.26:.14+.13*E(),v=s.clone().lerp(l,.29),y=l.clone().lerp(c,.64).multiplyScalar(h),b=[[-.78,-.91],[.41,-1],[1,-.38],[.94,.37],[.61,.71],[-.35,1],[-.88,.78],[-1,.35]].map(([e,r])=>{e+=.096*(E()-.5),r+=.14*(E()-.5);let o=Co(-.57,f+p*e-.23*r+.09*(E()-.5)),s=t+a*.5*e,c=i+d*r;return{cap:S(s,c,o),lip:S(s-a*.012,c+.046*d,o-.084),root:S(s-_,c+g*d,n-.68)}}),x=O(S(t,i,Co(-.56,f+.11)),y,m);for(let[t,n]of b.entries()){let i=b[(t+1)%b.length],a=i.cap.clone().sub(n.cap).setY(0).normalize(),s=Oo(.76+(a.z*r.x-a.x*r.z),.1,1),c=v.clone().lerp(o,1-s).multiplyScalar(h),l=y.clone().lerp(u,s*.86),d=e=>{let t=O(e.root,o.clone().multiplyScalar(.72*h),m);return O(e.lip,c,m),O(e.cap,l,m),O(e.cap,y.clone().multiplyScalar(.9+.19*E()),m),t},f=d(n),p=d(i);e.join(f,p,p+1,f+1),e.join(f+1,p+1,p+2,f+2),e.tris.push(x,f+3,p+3)}}function F(t,r,i){let d=r>14,f=r<6,p=d?4:r>9?3:f?1:2,m=.36+.61*E(),h=d?3.4:f?2.84:2.63+.58*E(),g=0,_=[0];for(let e=1;e<p;e++)_.push((e+.57*(E()-.5))/p);_.push(1);let v=_.map((e,a)=>{let o=d?.45+2.84*e:i*(.72+.41*e)+.55*(E()-.5),s=d?.23:m*.77,c=4*e*(1-e),l=t+r*(e-.5),u=h+(.42+.64*m)*c-(d?1.32:.67)*e+.77*(E()-.5),f=d?.46-.12*e:Oo(u-.65-1.07*m,.23,1.2),g=d?.32:1,_=(a>0&&a<p?.91:.58)+.39*E();return{back:S(l+_,f,Co(-.567,n+o+s)),lip:S(l,u,Co(-.63,n+o-.27*g)),foot:S(l-1.53*_,u+.64,n-.69)}});for(let t=1;t<=p;t++){let r=v[t-1],i=v[t],f=E(),m=t===1||t===p,h=d?.23:1,_=.84+.26*E(),y=.91+.18*E(),b=c.clone().lerp(l,(d?.84:.46)+.14*E()).multiplyScalar(y),S=s.clone().lerp(c,.27+.58*E()).multiplyScalar(y),C=b.clone().lerp(u,.8),w=S.clone().lerp(o,.66),T=(E()-.33)*.57;for(let[t,l]of[0,.068,.26+.46*E(),.925,1].entries()){let u=l===0||l===1,d=t===2,p=(d?.29:u?-.1:.12)+.13*E(),v=r.lip.clone().lerp(i.lip,l).addScaledVector(x,p+T);v.y=Co(-.605,v.y+.16*(E()-.51)+(u?-.11:0));let y=r.back.clone().lerp(i.back,l),D=v.clone().addScaledVector(x,.041+.057*E());D.y-=.023+.083*E();let k=r.foot.clone().lerp(i.foot,l).addScaledVector(x,d?.28:u?-.47:.02),A=D.clone().lerp(k,.65+.21*(E()-.5)).addScaledVector(x,.09),j=(u?.65:d?1.15:1.07)*_,M=O(y,b.clone().multiplyScalar(u?.78:.97),f);if(O(y.clone().lerp(v,.47+.26*(E()-.5)).addScaledVector(x,u?0:.081),b.clone().multiplyScalar((u?.95:1.09)*_),f),O(v,b.clone().multiplyScalar(u?.91:1.02),f),O(v,C.clone().multiplyScalar(u?.69:d?1.07:.93),f),O(D,C.clone().lerp(c,.42),f),O(D,S.clone().multiplyScalar(j),f),O(A,S.clone().lerp(w,.37*h).multiplyScalar(j),f),O(k,o,f),t)for(let t of[0,1,3,5,6])e.join(g+t,M+t,M+t+1,g+t+1);if(u){let t=O(y.clone().addScaledVector(x,-1.14).setY(n-.81),a,f),r=w.clone().lerp(c,l===1?.06:.32),i=O(y,r,f);O(v,m?S:s,f),O(D,r,f),O(A,o,f),O(k,o,f);for(let n=0;n<4;n++)e.tris.push(t,i+n,i+n+1)}g=M}}}for(let[e,n,r]of Ao[t])F(e,n,r);for(let r of jo[t]){let t=2.19+E()*.68,i=2.6+2.7*E();P(r,t,i,1.47,n+.46,.17);for(let e of[-1,1])P(r+e*(.39*i+E()*.42),t+.42+.52*E(),.83+1.24*E(),.41+.36*E(),n+.19+.4*E(),-.16);let a=r===36.5||r===45||r===23||r===72,o=a?1.24:r===65?.84:1;for(let s=0;s<6;s++){let c=r+(E()-.5)*i*.64*o,l=t+.32+.41*E(),h=n+.39,g=(.57+.49*E())*o,_=e.point(S(c,l,h),p,.035,.43);for(let t=0;t<8;t++){let n=t*Eo*.25+E()*.19,r=g*(.67+.55*E()),i=So(n)*r,o=xo(n)*r,s=r*(.54+.73*E())*(a?.54:1),u=d.clone().lerp(f,.16+.71*E()),p=e.point(S(c+i*.48-o*.28,l+o*.48+i*.28,h+s*.54),d,.025,.5);if(e.point(S(c+i*.47+o*.32,l+o*.47-i*.32,h+s*.55),u,.025,.5),e.point(S(c+i,l+o,h+s),u,.025,.5),e.tris.push(_,p,p+1),a){let t=u.clone().lerp(f,.21);e.point(S(c+.78*i-.24*o,l+.78*o+.24*i,h+s*.96),t,.025,.49),e.point(S(c+.78*i+.25*o,l+.78*o-.25*i,h+s*.81),t,.025,.49),e.join(p,p+1,p+4,p+3),e.tris.push(p+3,p+4,p+2)}else e.tris.push(p,p+1,p+2)}if(s%2==0||a&&s===3){let t=e.point(S(c+.068,l,h-.03),d,.028,.4),n=h+(a?1.29:1.55)*g,r=e.point(S(c+.081,l,n),f,.027,.31);e.tris.push(_,t,r);let i=e.point(S(c+.081,l+.012,n-.014),u,.027,.31);for(let t=0;t<10;t++){let r=t*Eo*.2,a=g*(t%2?.089:.181);e.point(S(c+.081+a*So(r),l+.75*a*xo(r),n-.67*a*xo(r)),m,.027,.31),t&&e.tris.push(i,i+t,i+t+1)}e.tris.push(i,i+10,i+1)}}}t===1&&(P(47.94,3.87,3.58,.81,n+2.18,.32),P(52.4,3.28,5.12,.74,n+.94,.69),P(23.86,3.51,2.47,.73,n+.88,.53),P(61.64,2.83,2.72,.94,n+.47,.21),P(34.15,3.61,1.23,.54,n+.31,.13),P(33.54,3.19,.86,.54,n+.21,.13))}}var{sin:No,cos:Po,max:Fo,min:Io,PI:Lo}=Math,{lerp:Ro}=I,zo=Lo*2,Bo=Oe.w/2,Vo=Oe.d/2,Ho=-3.8,Uo=w,Wo=e=>new L(e);function Go(e,t){let n=(t,n)=>Wo(e?n:t);return{inland:t,sunk:n(9655116,9016977),shadow:n(9191757,0xaa988a),face:n(0xd86b44,0xe6c9aa),cap:n(0xffb275,0xfff5dc),sod:n(0x98983b,6532194),sun:n(0xe0c959,0xadce5b),brush:n(6378542,2578753),bark:n(7422251,7426626),leaf:n(7437857,2261573),leafTip:n(0xb3bc30,7717701),ridge:n(0xa886a4,7386786),haze:n(0xf3c3a2,0xb0e9dd),sky:n(0xb2c6ed,8969462),horizon:n(0xfce1d4,0xe0fff5),deep:n(4286338,556418),shallow:n(9677744,4311472),reflection:n(0xe8a166,0xf5dfb9),foam:n(0xffebcc,0xf0ffff)}}var Ko=896,qo=class{shadows;shadow(e,t,n,r){let i=this.shadows??=new Uint8Array(Ko*Ko),a=(e.x+48)*Ko/192,o=(e.z+44)*Ko/148,s=t*Ko/192,c=n*Ko/148;for(let e=Fo(0,Math.floor(o-c));e<=Io(895,o+c);e++)for(let t=Fo(0,Math.floor(a-s));t<=Io(895,a+s);t++){let n=((e-o)/c)**2+((t-a)/s)**2,l=e*Ko+t;n<1&&(i[l]=Fo(i[l],r*255*(1-n*n)))}}xyz=[];rgb=[];wash=[];tris=[];point(e,t,n,r){return n<.1&&(e.y=Io(e.y,-.54)),this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.wash.push(n,r),this.xyz.length/3-1}join(e,t,n,r){this.tris.push(e,t,n,e,n,r)}close(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.join(r,i,i+t,r+t)}}geometry(){let e=new O;return e.setAttribute(`position`,new i(this.xyz,3)),e.setAttribute(`color`,new i(this.rgb,3)),e.setAttribute(`uv`,new i(this.wash,2)),e.setIndex(this.tris),e.computeBoundingSphere(),e}};function Jo(e,t){let n=new qo,r=pt(0x927c548f),i=new Uo(-.62,1.15,.5).normalize(),a=(e,a,o,s,c,l,u)=>{let d=new Uo(-a.z,0,a.x),f=c+l,p=(r()-.18)*o*.81,m=(r()-.42)*l*.4,h=.63+r()*.43;n.shadow(e,o*.83+s*.5,s*1.53,.61);let g=[[-.82,-.81],[.63,-.83],[1,-.38],[.94,.69],[.43,1],[-.65,.91],[-1,.55],[-1,-.42]].map(([e,t])=>[e*(.87+.28*r()),t*(.9+.2*r())]),_=t.cap.clone().multiplyScalar(h),v=n.point(new Uo(e.x+a.x*p,f+.035,e.z+a.z*p),_,u,-1);for(let r=0;r<8;r++){let l=g[r],y=g[(r+1)%8],b=a.clone().multiplyScalar((y[1]-l[1])*s).addScaledVector(d,-(y[0]-l[0])*o).normalize(),x=t.shadow.clone().lerp(t.face,.47+.91*b.dot(i)).multiplyScalar(h*(.91+.1*No(r*3.1+p))),S=(t,r,i,l)=>{let h=e.clone().addScaledVector(a,t[0]*o*i+p*r).addScaledVector(d,t[1]*s*i+s*.45*(1-r));return h.y=Ro(c,f,r)+m*t[0]*r,n.point(h,l,u,-1)},C=t.shadow.clone().multiplyScalar(.39*h),w=S(l,0,1.04,C),T=S(y,0,1.04,C),E=S(l,.69,.94,x.clone().multiplyScalar(.77)),D=S(y,.69,.94,x),O=x.clone().lerp(_,.55).multiplyScalar(1+.21*b.dot(i)),k=S(l,.925,.8,O),A=S(y,.925,.8,O),j=S(l,1,.63,_.clone().multiplyScalar(.86)),M=S(y,1,.63,_);n.join(w,T,D,E),n.join(E,D,A,k),n.join(k,A,M,j),n.tris.push(j,M,v)}};function o(e,t,i,a,o,s){e.y<1&&t>.3&&n.shadow(e,t*1.42,t*1.04,.45);let c=t<.39?4:a>.38?5:7,l=r()*zo,u=0;for(let[d,f]of[[-.7,.46],[-.13,1],[.51,.79],[.94,.34]]){let p=n.xyz.length/3;for(let u=0;u<c;u++){let p=u*zo/c+l,m=Po(p),h=No(p),g=f*t*(.91+.19*r()),_=new Uo(e.x+g*m,e.y+i*(d+r()*.13),e.z+g*h*.83),v=Fo(0,Io(1,.15+d*.94-m*.24+h*.17));n.point(_,o.clone().lerp(s,v),a,.7)}u&&n.close(u,c),u=p}for(let e=1;e<c-1;e++)n.tris.push(u,u+e,u+e+1)}function s(e,r,a,o){let s=r.clone().sub(e).normalize(),c=s.clone().cross(new Uo(0,0,1)).normalize(),l=s.clone().cross(c),u=n.xyz.length/3;for(let s of[e,r])for(let r=0;r<5;r++){let u=c.clone().multiplyScalar(Po(zo*r/5)).addScaledVector(l,No(zo*r/5));n.point(s.clone().addScaledVector(u,s===e?a:a*.54),t.bark.clone().multiplyScalar(.85+.6*u.dot(i)),o,0)}n.close(u,5)}function c(i,a,c){let l=e?.6:1.11,u=(e,t,n)=>new Uo(i.x+e*a,i.y+t*a,i.z+n*a),d=u(l*.24,1.19,.08),f=u(l*1.52,2.38,.22);s(u(0,-.52,0),d,.37*a,c),s(d,f,.27*a,c);let p=e?.81:.54;n.shadow(i,a*1.17,a*.89,.93),n.shadow(u(1.7,-.5,-1),a*2.7,a*1.94,.76),n.shadow(u(2.86,-.5,-1.7),a*2.4,a*1.45,.65);for(let[e,n,i,m]of[[-1.09,1.86,.42,.98],[1.37,2.06,0,1.18],[.77,2.34,-.89,1.13],[-.72,2.59,-.41,1.36],[.12,2.53,.81,1.07],[.54,3.06,.02,1.24]]){let h=u(e+l*1.44,n+.14*r(),i);s(n<2.1?d:f,h,.15*a,c);let g=t.leaf.clone().lerp(t.leafTip,.19+.62*r());o(h,a*m,a*m*p,c,t.brush,g)}o(u(.25,.23,-.27),a*.92,a*.48,c,t.brush,t.leaf)}if(Mo(n,e,Ho,i),!t.inland)return Yo(n);let l=t=>{let n=Po(t),r=No(t),i=(n**8+r**8)**(-1/8),a=e?.92:0,o=No(t*5+a)+.6*Po(t*8-.4)+.43*No(t*13)+.18*Po(t*22),s=Fo(0,Po(t*3+1.86))**18,c=Fo(0,Po(t*3+1.86))**170,l=9.4+o*1.42+s*3.1+(e?1.56+1.1*Po(t*4):0);return{point:(e,a)=>{let o=Io(1,Fo(0,e*.055)),s=3.31*No(t*4+e*.33)*o,u=c*Io(8,Fo(0,5.9+.18*e))*Fo(0,1-.0049*e*e);return new Uo(Bo+n*i*(Bo+l+e)+s*r,a-u,Vo+r*i*(Vo+l+e)-s*n)},mouth:s,cliff:1.53+1.18*(.5+.5*No(t*7+a))+.52*o,crown:1.5+1.4*Po(t*5+a)+1.2*No(t*3+1.41)+.68*No(t*13),sweep:1.35*No(t*9+1.91)+1.2*No(t*4+.28),channel:c}},u=0,d=0;for(let e=0;e<=288;e++){let r=zo*e/288,{point:i,mouth:a,cliff:o,crown:s,sweep:c}=l(r),f=Ho+o,p=f+2.54+.92*s-1.4*a,m=n.xyz.length/3,h=(e,t,a,o,s=1)=>{let c=i(e,t),l=.83+.11*No(2*r+.19*e)+.087*Po(11*r+.7*e)+.059*No(31*r);n.point(c,a.clone().multiplyScalar(l),o,s)};if(h(-1.22,-5.8,t.sunk,.13,-1),h(-.42,f-.27,t.face,.17,-1),h(.13,f,t.sun,.15),h(1.33,f+.35,t.sun,.14),h(3.49,f+.58+.17*s,t.sod,.18),h(4.44+.25*c,f+.73+.22*s,t.brush,.23),h(4.78+.25*c,p-.48,t.face,.21,-1),h(5.41+.25*c,p,t.cap,.22,-1),h(5.66+.25*c,p+.08,t.sun,.23),h(7.85+.32*c,p+.34,t.sun,.29),h(10.24+.4*c,p+.84+.32*s,t.sod,.35),h(12.51+.7*c,p+.75+.59*s,t.sun,.42),h(15.82+c,p+.61*s,t.sod,.47),h(19.76+c,.78*c-.28*s,t.sod,.53),h(20.37+c,2+.98*c-.28*s,t.face,.54,-1),h(20.94+c,2.52+c-.28*s,t.sun,.54),h(23.12+c,2+s+c,t.sun,.56),h(28.35+c,1.67*c+3,t.sod,.61),h(36,1.23*s+2,t.sun,.67),h(48,4+c,t.sod,.72),h(68,6+s,t.ridge,.87),h(250,11,t.ridge,1),d=n.xyz.length/3-m,e)for(let e=1;e<d;e++)n.join(u+e-1,u+e,m+e,m+e-1);u=m}let f=(e,t)=>{let n=0,i=e*.42;for(let a=0;a<288;a++){let o=a*zo/288,s=zo/288,c=l(o+s).point(0,0).sub(l(o).point(0,0)),u=c.length();for(;i<n+u;){let a=e*(.67+.79*r());t(o+s*(i-n)/u,c.clone().normalize(),a),i+=a}n+=u}};return f(4.3,(e,n,i)=>{let{point:s,cliff:u,crown:d,mouth:f,sweep:p,channel:m}=l(e);if(m>.13)return;let h=Ho+u,g=h+2.54+.92*d-1.4*f;if(a(s(-.34,0),n,i*.68,.95+r()*.91,-4.58,u+.85+r()*.38,.15),d>-.13&&r()<.91&&a(s(5.16+p*.25,0),n,i*.67,1.22,h-.4,2.89+.88*d-1.35*f,.24),r()<.47){let e=s(2,h+.46);for(let i=0;i<4;i++)o(e.clone().addScaledVector(n,i*.63),.56+r()*.53,.49+r()*.55,.18,t.brush,t.leafTip)}if(r()<.48)for(let e=0;e<7;e++)o(s(1.42+r()*1.91,h+.48).addScaledVector(n,r()*2.2),.13+r()*.13,.18,.16,t.sod,t.foam);d>.88&&r()<.54&&c(s(7.2+.33*p,g+.19),.82+r()*.65,.22)}),f(e?9.8:12.4,(t,n)=>{let{point:i,cliff:a,crown:o,mouth:s}=l(t);if(s>.58)return;let u=i(2.94,Ho+a+.58+.15*o);c(u,.83+r()*.67,.15),r()<(e?.78:.41)&&c(u.clone().addScaledVector(n,3.21),.69+r()*.35,.17)}),f(13.5,(e,i)=>{let{point:a,mouth:c,crown:u,sweep:d}=l(e);if(c>.45)return;let f=a(22.7+d,2+u+d-.19),p=Math.floor(2+r()*3);for(let e=0;e<p;e++){let a=f.clone().addScaledVector(i,1.46*e),c=.62+r()*.58;n.shadow(a,1.94*c,c,.65);let l=a.clone().add(new Uo(.58*c,1.39*c,0));s(a.clone().add(new Uo(0,-1.62,0)),l,.25*c,.54),o(l,1.42*c,.92*c,.54,t.brush,t.leaf)}}),Yo(n)}function Yo(e){let t=e.shadows?Ko:1,n=new g(e.shadows??new Uint8Array(1),t,t,b);return n.magFilter=C,n.generateMipmaps=!!e.shadows,n.minFilter=e.shadows?ae:C,n.needsUpdate=!0,{geometry:e.geometry(),shade:n}}var Xo=`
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
}`,Zo=`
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
}`,Qo=`
varying vec2 site;
void main(){
  site = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`,$o=`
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
}`;function es(e,t=!1){let n=Go(e,t),r={value:$e()},{geometry:i,shade:a}=Jo(e,n),o=new P(i,new x({side:2,uniforms:{ink:r,shade:{value:a},ridge:{value:n.ridge},haze:{value:n.haze},sky:{value:n.sky},horizon:{value:n.horizon}},vertexShader:Xo,fragmentShader:Zo}));return o.name=t?`Whistlepine / uplands`:`Whistlepine / wave-cut banks`,o.renderOrder=9,o.raycast=()=>{},{banks:o,p:n,ink:r,shade:a}}function ts(e=!1){let t=new m,n={value:0};t.name=e?`Orchard Jade / valley`:`Apricot Daylight / valley`;let{banks:r,p:i,ink:a,shade:o}=es(e,!0),{texture:s,rect:c}=it([r],Ho),l=new P(new d(192,148).rotateX(-Lo*.5).translate(Bo,Ho,Vo),new x({uniforms:{ink:a,clock:n,rect:{value:c},span:{value:wt},line:{value:s},deep:{value:i.deep},shallow:{value:i.shallow},foam:{value:i.foam},reflection:{value:i.reflection}},vertexShader:Qo,fragmentShader:$o}));return l.name=`Whistlepine / river`,l.renderOrder=10,l.raycast=()=>{},t.add(r,l),{group:t,update(e){n.value=e},dispose(){t.removeFromParent(),t.clear();for(let e of[r,l])e.geometry.dispose(),e.material.dispose();s.dispose(),o.dispose()}}}function ns(e,t=new pe(48,30),n=!1){return new x({name:e?`Orchard / chalk headland`:`Apricot / red sandstone headland`,fog:!0,defines:{...e?{LIMESTONE:1}:{},...n?{SPILLWAY_MANTLE:1}:{}},uniforms:{...A.clone(F.fog),pigment:{value:$e()},boardHalf:{value:t}},vertexShader:`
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
      }`})}function rs(e,t){let n=[],r=[],a=[],o=[],s=pt(53443),{lerp:c}=I,l=new w,u=new w,d=new w,f=new w;function p(e){let t=u.distanceTo(l),i=Math.floor(t*5.7+s());for(let t=0;t<i;t++){f.lerpVectors(l,u,(t+.17+.66*s())/i);let c=.5+.5*Math.sin(f.x*2.7+f.z*2.1),p=.11+.115*s(),m=-.228+.12*c+.19*s(),h=.156+.14*c+.137*s(),g=.74+.25*s(),_=n.length/3;function v(t,i,o,s){n.push(f.x+t*d.z+o*d.x,f.y+i,f.z-t*d.x+o*d.z),r.push(d.x*.45,.9,d.z*.45),a.push(1,.17,e,s*g)}v(-p,.022,-.042,.87),v(p,.022,-.042,.87),v(m*.42-p*.61,h*.26,.15,1.21),v(m*.42+p*.61,h*.26,.15,1.21),v(m,-h,.256,.61),o.push(_,_+2,_+1,_+1,_+2,_+3,_+2,_+4,_+3)}}for(let t of e.children){if(!(t instanceof P))continue;let e=t.geometry,{position:n,normal:r,bed:i}=e.attributes,a=e.index;for(let e=0;e<a.count;e+=3){let t=a.getX(e),o=i.getZ(t);if(o>.18||i.getY(t)>1.5)continue;let s=0;d.set(0,0,0);for(let t=0;t<3;t++){let o=a.getX(e+t),f=a.getX(e+(t+1)%3);d.x+=r.getX(o),d.z+=r.getZ(o);let p=i.getY(o),m=i.getY(f);if(p<0==m<0)continue;let h=-p/(m-p);(s++===0?l:u).set(c(n.getX(o),n.getX(f),h),c(n.getY(o),n.getY(f),h),c(n.getZ(o),n.getZ(f),h))}s!==2||d.lengthSq()<.04||(d.normalize(),p(o))}}let m=new O;m.setAttribute(`position`,new i(n,3)),m.setAttribute(`normal`,new i(r,3)),m.setAttribute(`bed`,new i(a,4)),m.setIndex(o);let h=new P(m,t);return h.name=`Whistlepine / sea cliff velvet`,h}var is={east:29,span:.9,rise:.68,forward:.526,lip:{x:32,y:6.03,z:-13.65,width:7.5},cliffs:[[17.6,-22,9.33,8.35,9.72,.12,-.05],[25,-18.05,3.26,5.85,7.36,-.07,-.06],[38.4,-18.75,2.8,6,7.42,.09,-.06],[28.5,-29.3,17,7.3,12.6,.12,-.16],[3.1,-19.5,11.4,9.5,7.34,-.03,.22],[7.6,-15.1,7.1,4.7,3.4,.15,-.14],[-13.7,-16,11.7,10.3,11.4,.14,-.29],[-15.6,-2.6,6.45,10.6,7.8,-.17,-.27],[-20.3,9,10.4,13.1,9.1,-.08,.02],[-18.8,20.2,8.4,11.5,6.25,.25,-.086],[-27.5,4.2,11.5,24.5,12.7,-.18,.12],[-20.5,28.2,8.6,8.4,3.75,.29,-.16],[81.4,-15.9,3.3,3.9,4.6,-.2,-.25,.04],[75.4,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[78.9,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[82.5,-13.6,2.5,2.1,1.6,-.2,-.2,.05,`stone`],[84.9,-13.1,1.32,1.1,.42,.3,-.24,.05,`stone`],[20.4,-13.4,3.3,2.22,2.25,.28,.42,0,`stone`],[23.9,-14.1,2.56,1.56,1.21,.06,-.25,0,`stone`],[40.7,-10.65,2.59,1.54,1.11,-.26,.24,0,`stone`],[-10.65,3,2.6,4.3,2.76,.18,-.21,0,`stone`],[-11.2,6.3,2.45,2.57,3.41,-.49,-.41,0,`stone`],[-10.2,8.3,1.31,1.63,.65,-.27,-.23,0,`stone`],[-11.4,17.3,2.86,3.51,2.64,.51,.22,0,`stone`],[-9.88,20.6,1.31,2.32,1.48,.45,-.11,0,`stone`]],islands:[[61.4,-15.75,2.76,2.31,1.42,.19,-.24,.29],[63.4,-15.1,1.49,1.41,.63,-.15,-.13,.29,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[91,-26.3,2.9,3.25,2.4,.1,-.11,.38],[82,-35,6.1,4.1,3.1,.02,-.21,.43],[-19,-34,24,16,19,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]]};function as(e=!1,t=null){if(t===`valley`)return ts(e);let n=new m,r=new m;n.name=e?`Orchard Jade / coast`:`Apricot Daylight / coast`;let{banks:i,shade:a}=es(e),o=ns(e),s=bo(o,is);s.add(rs(s,o));for(let e of s.children)e.raycast=()=>{};r.position.y=Ho-et,i.position.y=-r.position.y;let c=rt(i,s);return e&&(c.surface.material.defines.ORCHARD_WATER=1),r.add(i,s,c.group),n.add(r),{group:n,update:c.update,dispose(){n.removeFromParent(),n.clear(),i.geometry.dispose(),i.material.dispose(),a.dispose(),o.dispose();for(let e of s.children)e instanceof P&&e.geometry.dispose();c.dispose()}}}var os=0,ss=1,cs=new w,ls=new D,us=new ee,ds=new w,fs=new oe,ps=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new _s,this.unassigned=new _s,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new gs(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new w;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,cs)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===os){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new w,t=new w,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,ls.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){ls.closestPointToPoint(n.point,!0,ds);let e=ds.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,us.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(us.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(us.distanceToPoint(l.point)<0){u.push(ms.create(o,s,c),ms.create(l,s,o),ms.create(l,c,s),ms.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(ms.create(o,c,s),ms.create(l,o,s),ms.create(l,s,c),ms.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===os&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=ss;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===os&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=ms.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},ms=class e{constructor(){this.normal=new w,this.midpoint=new w,this.area=0,this.constant=0,this.outside=null,this.mark=os,this.edge=null}static create(t,n,r){let i=new e,a=new hs(t,i),o=new hs(n,i),s=new hs(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return fs.set(e.point,t.point,n.point),fs.getNormal(this.normal),fs.getMidpoint(this.midpoint),this.area=fs.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},hs=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},gs=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},_s=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},vs=class extends O{constructor(e=[]){super();let t=[],n=[],r=new ps().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new i(t,3)),this.setAttribute(`normal`,new i(n,3))}},ys=Math.PI*2,bs=2.47;function xs(){let e=[],t=[],n=[];function r(r,i,a,o,s,c){let l=r*Math.PI/180,u=Math.cos(l),d=Math.sin(l),f=(e,t,n)=>new w(u*e-d*t*o,n,d*e+u*t*o),p=s-Math.abs(c),m=new vs([f(i-.09,-.42,-.22),f(i-.12,.49,-.25),f(a-.34,-.44,-.16),f(a-.22,.39,-.13),f(a,-.27,.3*p),f(a-.06,.37,.45*p),f(a-.31,-.48,.67*p-.47*c),f(a-.38,.46,.74*p+.45*c),f(i+.23,-.52,.86*p-.75*c),f(i+.13,.34,p+c),f(i-.03,-.21,p-.85*c),f(i-.18,.16,.53*p)]),h=m.getAttribute(`position`),g=m.getAttribute(`normal`);for(let r=0;r<h.count;r++){let o=h.getX(r),c=h.getY(r),l=h.getZ(r);e.push(o,c,l),t.push(g.getX(r),g.getY(r),g.getZ(r));let f=-(g.getX(r)*u+g.getZ(r)*d);n.push(.03+.22*f+.47*(a-Math.hypot(o,l))/(a-i)-.23*c/s)}m.dispose()}r(211,1.31,2.44,1.77,3.82,-.5),r(184,1.39,2.53,1.19,3.12,.33),r(160,1.49,2.5,1.15,2.65,.2),r(139,1.38,2.27,.99,1.75,.15),r(243,1.13,2.1,.96,1.32,-.17),r(-37,1.23,2.19,1.37,1.66,.08),r(-10,1.42,2.46,1.37,2.66,-.42),r(17,1.4,2.4,1.09,2.18,-.22),r(40,1.23,2.21,1.15,1.94,.27),r(69,1.22,2.21,1.12,1.55,-.14),r(174,1.92,2.59,.66,.72,-.06),r(144,1.95,2.57,.54,.52,.11),r(124,1.6,2.3,.65,.82,.08),r(57,1.91,2.41,.84,.42,-.05),r(25,1.84,2.5,.66,.72,.15);let a=new v(1,1).scale(1.95,.28,1.87).translate(0,-.058,0);a.computeVertexNormals();let o=a.getAttribute(`position`),s=a.getAttribute(`normal`);for(let r=0;r<o.count;r++){let i=o.getX(r),a=o.getZ(r);e.push(i,o.getY(r),a),t.push(s.getX(r),s.getY(r),s.getZ(r)),n.push(.46-.18*Math.hypot(i,a))}a.dispose();let c=new O;return c.setAttribute(`position`,new i(e,3)),c.setAttribute(`normal`,new i(t,3)),c.setAttribute(`aHeat`,new i(n,1)),c}function Ss(e){let t=[],n=[];function r(r,i){let a=t.length/3;for(let o=0;o<=r;o++){let s=o===0||o===r?1:e,c=t.length/3;for(let n=0;n<s;n++)t.push(...i(o/r,n*ys/e));if(o>0)for(let t=0;t<e;t++){let i=(t+1)%e,s=a+(o===1?0:t),l=c+(o===r?0:t);o>1&&n.push(s,l,a+i),o<r&&n.push(l,c+i,o===1?a:a+i)}a=c}}function a(){let e=new O;return e.setIndex(n),e.setAttribute(`position`,new i(t,3)),e.computeVertexNormals(),e}return{strand:r,finish:a}}function Cs(){let e=Ss(32);return e.strand(24,(e,t)=>{let n=.838*Math.sin(Math.PI*e**.68)**.85;return[n*Math.cos(t)+.08*e*e,e*bs,n*Math.sin(t)-.27*e*e]}),e.finish()}function ws(){let e=Ss(20);for(let t of[-1,1])e.strand(22,(e,n)=>{let r=(1-e)**6,i=e===0||e===1?0:.072+.95*r+.195*e**7+.015*Math.cos(8*e),a=t*(.47+.14*Math.sin(e*3.1))+(t<0?.29*r:.35*(1-e)**2),o=t<0?.29+.72*(1-e)**2+.51*r:.17-.17*(1-e)**2-.32*r;return[a+i*Math.cos(n),e,o+i*Math.sin(n)]});return e.finish()}function Ts(e,t){return new x({uniforms:{uTime:e},defines:t===`basalt`?{BASALT:1}:t===`ink`?{INK:1}:{},vertexShader:`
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
          float h=p.y/${bs};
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
      }`})}function Es(){let e=new m;e.name=`Cinder Heart`;let t={value:0},n=new P(xs(),Ts(t,`basalt`)),r=new P(Cs(),Ts(t,`core`)),i=new P(ws(),Ts(t,`ink`));n.name=`Broken basalt`,r.name=`Heart`,i.name=`Goo tethers`,e.add(n,r,i);function a(n,a){t.value=n;let o=Math.min(1.44,Math.max(0,a/e.scale.y)),s=Math.sin(n*1.17);r.position.y=1.46+o*.55+.105*s,r.scale.set(1-.009*s,1+.018*s,1-.009*s),i.position.y=o-.155,i.scale.y=r.position.y+.5*r.scale.y-i.position.y,i.rotation.y=.065*Math.sin(n*1.17-.7)}return a(0,0),{group:e,update:a}}var{PI:Ds,cos:Os,sin:ks}=Math,Z=[0xd9bd9d,0xc8b199,0xe0c8a9,0xd2ba9d,0xcbb79c],As=9916704,js=0xffb841,Ms=0xffe5a2,Ns=7756604,Ps=.43,Fs={span:1.88,return:1.36,rear:2.54,depth:.86,end:1.5},Is={riser:Ps/4,run:.46,width:2.98},Ls={sill:1.03,pane:.66,eave:1.73},Rs=[0,1].map(e=>new v(1,e).getAttribute(`position`)),zs=class{vertices=[];colors=[];paint=new L;vertex(e,t,n){let r=this.paint.setHex(t);this.vertices.push(...e),this.colors.push(r.r*n,r.g*n,r.b*n)}triangle(e,t,n,r,i=1,a=i,o=i){this.vertex(e,r,i),this.vertex(t,r,a),this.vertex(n,r,o)}slab(e,t,n,r,i,a,o,s=.06,c=0,l=1){let u=r/2,d=a/2,f=Math.min(s,u*.47,d*.47,i*.37),p=l*ks(e*37+t*81+n*9),m=[[-u+f*(1.6+p*.33),-d],[-u,-d+f*(1.5-p*.5)],[-u,d-f*(1.4+p*.54)],[-u+f*(1.5-p*.48),d],[u-f*(1.55+p*.55),d],[u,d-f*(1.45-p*.4)],[u,-d+f*(1.6+p*.41)],[u-f*(1.5-p*.31),-d]],h=(r,i,a=!1)=>m.map(([o,s],c)=>[e+o*(1-i/u),t+r+(a?p*f*.35*ks(c*31.71):0),n+s*(1-i/d)]),g=[h(0,f*.65),h(f*.7,0),h(i-f,c,!0),h(i,f+c)],_=[.24,.44,.92,1.19];for(let r=0;r<m.length;r++){let a=(r+1)%m.length;for(let e=0;e<3;e++){let t=g[e],n=g[e+1],i=_[e],s=_[e+1];this.triangle(t[r],t[a],n[a],o,i,i,s),this.triangle(t[r],n[a],n[r],o,i,s,s)}this.triangle([e,t+i,n],g[3][r],g[3][a],o,1.03,.91,.91)}}pebble(e,t,n,r,i,a,o,s=0){let c=Rs[s];for(let s=0;s<c.count;s++){let l=c.getX(s),u=c.getY(s),d=c.getZ(s);this.vertex([e+r*l,t+i*u,n+a*d],o,.76+u*.46)}}moss(e,t,n,r){this.pebble(e,t,n,r,r*.5,r*.79,8953900),this.pebble(e+.69*r,t+.08*r,n-.28*r,r*.56,r*.42,r*.56,0xa5bd35),this.pebble(e-.66*r,t-.11*r,n+.35*r,r*.65,r*.45,r*.6,8557346),this.pebble(e+.24*r,t+.16*r,n+.39*r,r*.48,r*.36,r*.52,0xc0cb39)}finish(e){let t=new O;if(e){let t=this.vertices;for(let n=0;n<t.length;n+=3)[t[n],t[n+2]]=e(t[n],t[n+2])}return t.setAttribute(`position`,new i(this.vertices,3)),t.setAttribute(`color`,new i(this.colors,3)),t.computeVertexNormals(),t}};function Bs(){let e=new zs;e.slab(0,-.035,0,3.98,.24,3.98,Z[1]);for(let t of[-1,1]){for(let n of[-1.32,0,1.32])e.slab(n,.184,t*1.72,1.317,.246,.56,Z[n===0?2:0],.044);for(let n of[-.96,0,.96])e.slab(t*1.72,.184,n,.56,.246,.96,Z[n===0?3:1],.04)}return e.finish()}function Vs(e){let t=new zs,n=Fs.depth,r=e?Fs.return*Ds/2:Fs.span;t.slab(0,-.05,.018,r,.35,n-.03,Z[1]);for(let e of[-1,1])t.slab(r*.25*e,.27,0,r*.5,.46,n-.08,Z[e===1?4:0]),t.slab(r*.36*e,.72,0,r*.28,.4,n-.065,Z[e===1?1:3],.045),t.slab(r*.25*e,1.105,0,r*.5,.3,n,Z[e===1?0:2],.058);if(t.slab(0,.72,0,r*.44,.4,n-.065,Z[0]),t.moss(.09,.046,.383,.245),t.moss(-.42,1.39,.31,.205),t.moss(-.59,1.39,.056,.135),t.moss(-.3,1.29,.411,.1),t.pebble(-.43,1.23,.418,.12,.21,.042,9413164),!e)return t.finish();t.slab(0,1.34,0,1.03,.36,.94,Z[1],.09,.035),t.slab(0,1.68,0,.96,1.11,.86,Z[0],.14,.08,1.71);let i=[[-.165,1.72,.423],[-.034,2.06,.42],[-.098,2.19,.41],[.117,2.44,.394],[.19,2.67,.362]];for(let e=0;e<i.length-1;e++){let n=i[e],r=i[e+1];t.triangle(n,[n[0]+.045,n[1],n[2]],r,5917766),t.triangle(n,r,[n[0]-.037,n[1],n[2]],0xe9c991)}return t.slab(0,2.66,0,.86,.11,.79,Ns,.028),t.slab(0,2.745,0,.88,.14,.81,js,.05,.054),t.slab(0,2.86,0,.69,.17,.63,Z[2],.055,.048),t.slab(0,2.49,.39,.17,.31,.064,js,.026),t.moss(-.27,1.71,.38,.21),t.moss(.45,1.42,.115,.25),t.moss(-.63,1.445,-.13,.18),t.moss(.25,2.91,-.18,.115),t.finish((e,t)=>{let n=Ds/4+e/Fs.return,r=Fs.return-t;return[ks(n)*r,-Os(n)*r]})}function Hs(){let e=new zs,{width:t,run:n,riser:r}=Is;for(let i=0;i<3;i++){let a=(i+.5)*n,o=(3-i)*r;e.slab(0,-.043,a,t,o+.043,n+.022,Z[2-i],.038);for(let t of[-1,1])e.slab(t*1.71,-.04,a,.451,o+.17,n+.024,Z[3-i],.052)}return e.moss(-1.58,.02,1.31,.14),e.moss(1.34,.113,1.26,.09),e.moss(-1.46,.244,.71,.15),e.finish()}function Us(){let e=new zs;e.slab(0,-.045,0,1.1,.29,1.12,Z[1]),e.slab(0,.23,0,.96,.47,.98,Z[0],.075),e.slab(0,.68,0,1,.2,.99,Z[2],.048),e.slab(0,.86,0,.82,.13,.82,As,.025),e.slab(0,.96,0,.88,.095,.86,js,.024);for(let t of[-1,1]){for(let n of[-1,1])e.slab(.324*t,1,.324*n,.091,.765,.091,js,.015);e.slab(0,.72,t*.495,.13,.15,.058,js,.012),e.slab(t*.495,.72,0,.058,.15,.13,js,.012)}e.slab(0,1.7,0,.83,.105,.83,As,.021),e.slab(0,1.76,0,.992,.115,.992,js,.032),e.slab(0,1.84,0,.927,.31,.927,0xffe5b7,.035,.255,0);for(let t of[-1,1])e.slab(0,1.823,t*.439,.125,.11,.099,js,.019),e.slab(t*.439,1.823,0,.099,.11,.125,js,.019);e.slab(0,2.12,0,.404,.12,.404,As,.029),e.pebble(0,2.33,0,.181,.177,.181,0xe8932e,1),e.pebble(.044,2.41,.121,.054,.052,.05,Ms);for(let t of[-1,1])e.moss(.35*t,.044,.48,.205),e.moss(.455*t,.24,-.15,.103);return e.finish()}function Ws(){let e=new zs,t=Ls.pane*.5;for(let n=0;n<4;n++){let r=n*Ds/2,i=(e,n)=>[e*Os(r)+t*ks(r),n,t*Os(r)-e*ks(r)],a=i(0,(Ls.sill+Ls.eave)/2),o=[i(-t,Ls.sill),i(t,Ls.sill),i(t,Ls.eave),i(-t,Ls.eave)];for(let t=0;t<4;t++)e.triangle(o[t],o[(t+1)%4],a,0xffffff,.37,.37,2.45)}return e.finish()}function Gs(){let e=new zs,t=[[-.27,-.48],[-.48,-.21],[-.49,.13],[-.35,.33],[-.09,.49],[.23,.43],[.46,.22],[.48,-.15],[.3,-.46]],n=(e,n,r)=>[t[e][0]*n,r,t[e][1]*n];for(let r=0;r<t.length;r++){let i=(r+1)%t.length,a=n(r,1,.046),o=n(i,1,.046),s=n(r,.91,.078),c=n(i,.91,.078);e.triangle(n(r,1,-.032),n(i,1,-.032),o,Z[3],.28,.28,.83),e.triangle(n(r,1,-.032),o,a,Z[3],.28,.83,.83),e.triangle(a,o,c,Z[2],.81,.87,1.24),e.triangle(a,c,s,Z[2],.81,1.24,1.24),e.triangle([0,.083,0],s,c,Z[2],1.12,.94,.93)}return e.finish()}function Ks(){let e=new zs;e.pebble(-.16,.123,-.1,.325,.267,.3,Z[4]),e.moss(.088,.056,.132,.285),e.moss(-.255,.064,.083,.166);for(let t=0;t<6;t++){let n=t*2.4,r=.21+.215*Os(n),i=-.09+.19*ks(n);e.pebble(r,.175,i,.065,.18,.069,0x9bb92c),e.pebble(r,.321+ks(n)*.05,i,.084,.069,.08,t%2?0xffcd41:0xfff4c0)}return e.finish()}var qs={dais:Bs(),wall:Vs(!1),corner:Vs(!0),lantern:Us(),glass:Ws(),stair:Hs(),flag:Gs(),flowers:Ks()};function Js(){let{run:e,riser:t}=Is,n=.13,r=[[-.63,.04,.97,.23,.12],[.98,.09,.62,.23,.13],[-.68,.23,.19,.36,.11],[-1.19,.18,.44,.32,.26],[-1.28,.61,.31,.52,.19],[-1.21,1.08,.25,.44,.16],[-1.5,.91,.23,.29,.18],[-1.36,1.42,.37,.22,.16],[-.96,.83,.25,.14,.1],[1.24,.25,.37,.4,.24],[1.37,.61,.26,.48,.17],[1.27,1.01,.19,.38,.12],[1.31,1.41,.31,.35,.17],[.87,1.57,.54,.26,.24],[.21,1.59,.53,.16,.16],[.86,1.25,.25,.26,.11],[1.57,.49,.19,.23,.19],[1.72,.65,.1,.27,.19],[-.66,1.62,.65,.21,.16],[-1.27,1.57,.44,.21,.18],[-.64,1.79,.22,.105,.12],[1.69,1.59,.17,.09,.105],[-1.84,1.65,.094,.073,.098],[.34,1.88,.1,.055,.114]],a=[],o=[];for(let i=0;i<=40;i++)for(let s=0;s<=68;s++){let c=4*s/68-2,l=2.23*i/40-.26,u=0;for(let n=0;n<=3;n++)u+=t*(1-I.smoothstep(l,n*e-.08,n*e+.2));let d=-1;for(let[e,t,i,a,o]of r){let r=1-((c-e)/i)**2-((l-t)/a)**2,s=o*Math.sqrt(Math.max(0,r))+Math.min(0,r)*.21,u=Math.max(0,n-Math.abs(d-s));d=Math.max(d,s)+u*u/(4*n)}let f=a.length/3;if(a.push(c,u+Math.max(-.22,d),l),i&&s){let e=f-68-2;Math.max(a[e*3+1],a[e*3+4],a[f*3-2],a[f*3+1])>u-.06&&o.push(e,f-1,f,e,f,e+1)}}let s=new O;return s.setAttribute(`position`,new i(a,3)),s.setIndex(o),s.computeVertexNormals(),s}var Ys=Js(),Q={lilac:`#c98bff`,mint:`#69f6d0`,warning:`#ff886e`,dark:`#202741`,pulseSeconds:.9,warningSeconds:.8,beamSeconds:2,chargeMoment:1.5,cellLockSeconds:.4,beamRiseSeconds:.3,deliverySeconds:.55,mapAcross:100};function Xs(e){let t=Math.max(0,Math.min(1,e.charge/e.goal)),n=e.clear?e.linked?t>=1?`ready`:e.enabled?e.attacked?`attacked`:`charging`:`off`:`link`:`goo`,r=Math.floor(t*100);return{lock:n,percent:r,label:{goo:`Flooded`,link:`No link`,ready:`Ready`,off:`Off`,charging:r+`%`,attacked:`Attacked`}[n],progress:t,lit:Math.floor(t*12+1e-8),attacked:!!e.attacked}}function Zs(e){let t=[];return e.clear||t.push(`Clear the goo`),e.linked||t.push(`Link a Pylon`),!e.enabled&&e.charge<e.goal&&t.push(`Turn Gates on at HQ`),e.linked&&e.attacked&&t.push(`Protect its Pylon`),t}function Qs(){return`<svg class="q-gate-dial" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="13"/><path class="q-gate-dial-core" d="M18 10l5 8-5 8-5-8z"/>`+Array.from({length:12},(e,t)=>`<rect data-segment="`+t+`" x="16.5" y="1" width="3" height="6" rx="1" transform="rotate(`+t*30+` 18 18)"/>`).join(``)+`</svg>`}function $s(e,t){let n=e.querySelector(`svg`);n&&n.getAttribute(`data-lit`)!==String(t)&&(n.setAttribute(`data-lit`,String(t)),n.querySelectorAll(`[data-segment]`).forEach((e,n)=>e.classList.toggle(`on`,n<t)))}var{sin:ec,cos:tc,PI:nc,abs:rc}=Math,ic=new re().makeScale(0,0,0),ac=new T({vertexColors:!0,roughness:.79}),oc=new j({vertexColors:!0,toneMapped:!1}),sc=new T({color:3749441,roughness:.3,metalness:.08,envMapIntensity:1.9}),cc=new L(Q.dark),lc=.11,uc=.045,dc=.5,fc=2,pc=2.52,mc=2.37;function hc(){let e=new m;e.name=`Old Gate foundation`;let t=new P(qs.dais,ac);return t.name=`Gate dais`,t.castShadow=t.receiveShadow=!0,e.add(t),e}function gc(e,t,n){let r=[];function i(i,a,o,s=0,c=1,l=1,u=1){let d=qs[i];d.boundingBox||d.computeBoundingBox();let f=d.boundingBox;i===`stair`&&(Ys.boundingBox||Ys.computeBoundingBox(),f=f.clone().union(Ys.boundingBox));let{min:p,max:m}=f,h=(p.x+m.x)*.5*c,g=(p.z+m.z)*.5*l,_=tc(s),v=ec(s),y=e.x+a+h*_+g*v,b=e.z+o-h*v+g*_,x=t.quarryHeight(y,b);if(rc(x-e.y)>lc)return;let S=(m.x-p.x)*.5*c,C=(m.z-p.z)*.5*l,w=S*rc(_)+C*rc(v),T=S*rc(v)+C*rc(_),E=Math.ceil(w/dc),D=Math.ceil(T/dc);for(let e=-E;e<=E;e++)for(let r=-D;r<=D;r++){let i=y+e*w/E,a=b+r*T/D;if(n(i,a)||t.quarryShelf(i,a)!==`shelf`||rc(t.quarryHeight(i,a)-x)>uc)return}r.push({kind:i,x:y,y:x,z:b,yaw:s,w:c,d:l,halfX:w,halfZ:T,light:u,anchorX:e.x+a,anchorZ:e.z+o})}let a=Fs.return-Fs.rear,o=(Fs.end-a)*.5;for(let e of[-1,1]){i(`wall`,e*Fs.span*.5,-Fs.rear,0,1,1,e===1?1:.94),i(`corner`,e*Fs.span,a,e===1?0:nc/2);let t=e*(Fs.span+Fs.return);for(let n=0;n<2;n++)i(`wall`,t,a+(n+.5)*o,-e*nc/2,o/Fs.span,1,n?.92:1);i(`lantern`,e*pc,mc),i(`flowers`,e*3.23,1.82,e*1.06),i(`flowers`,e*2.55,-1.34,e*.47,.82,.82),i(`flowers`,e*2.71,.18,e*1.91,.68,.68),i(`flowers`,e*3.3,2.64,-e*.38,.75,.75)}i(`stair`,0,fc);for(let[t,[n,a,o,s,c]]of[[-2.39,3.31,.67,.51,-.18],[-1.78,3.94,1.04,.82,.33],[-.585,4,1.1,.92,-.04],[.65,4,1.24,.91,.06],[1.85,3.88,1,.72,-.25],[2.5,3.27,.68,.51,.15],[-1.23,4.66,.75,.56,-.21],[-.1,4.95,1.28,.83,.09],[1.04,4.66,.68,.59,.26],[1.65,4.5,.41,.32,-.2],[.64,5.33,.45,.33,-.31],[-.09,5.69,.66,.46,.15],[-2.98,3.12,.36,.31,.16],[3.05,3.13,.36,.29,-.32]].entries()){let l=r.length;i(`flag`,n,a,c,o,s,.95+.105*ec(e.x+e.z+t*1.9)),l===r.length&&rc(n)<1&&a===4&&i(`flag`,n,3.66,c,o,.46)}return r}function _c(e){let{anchorX:t,y:n,anchorZ:r,yaw:i,w:a,d:o}=e;return new re().makeRotationY(i).scale(new w(a,1,o)).setPosition(t,n,r)}function vc(e,t,n){let r=new m;r.name=`Gate altars`;let i=e.flatMap((e,r)=>gc(e,t,n).map(e=>({...e,site:r,matrix:_c(e),shown:!0}))),a=e.map(()=>!1),o=e.map(()=>cc.clone());function s(e,t,n,i){let a=new c(t,n,i);return a.name=e,a.castShadow=a.receiveShadow=n===ac,a.raycast=()=>{},r.add(a),a}let l=e=>i.filter(t=>t.kind===e).length,u=s(`Gate lantern glass`,qs.glass,oc,l(`lantern`)),d=s(`Gate stair goo`,Ys,sc,l(`stair`)),f=[...new Set(i.map(e=>e.kind))].map(e=>{let t=i.filter(t=>t.kind===e),n=s(`Gate `+e,qs[e],ac,t.length);return t.forEach((t,r)=>{n.setMatrixAt(r,t.matrix),n.setColorAt(r,new L().setScalar(t.light)),e===`lantern`&&(u.setMatrixAt(r,t.matrix),u.setColorAt(r,o[t.site])),e===`stair`&&d.setMatrixAt(r,t.matrix)}),n.computeBoundingSphere(),{kind:e,mesh:n,seats:t}}),p=f.find(e=>e.kind===`lantern`)?.seats??[],h=f.find(e=>e.kind===`stair`)?.seats??[];u.visible=p.length>0,u.computeBoundingSphere(),d.visible=!1,d.computeBoundingSphere();function g(){d.visible=!1,h.forEach((e,t)=>{let n=e.shown&&a[e.site];d.setMatrixAt(t,n?e.matrix:ic),n&&(d.visible=!0)}),d.instanceMatrix.needsUpdate=!0}function _(e,t,n){n!==a[e]&&(a[e]=n,g()),o[e].equals(t)||(o[e].copy(t),p.forEach((n,r)=>{n.site===e&&u.setColorAt(r,t)}),u.instanceColor&&(u.instanceColor.needsUpdate=!0))}function v(e){for(let{kind:t,mesh:n,seats:r}of f)r.forEach((r,i)=>{let a=!e.some(e=>rc(e.x-r.x)<r.halfX+.94&&rc(e.z-r.z)<r.halfZ+.94);if(a===r.shown)return;let o=a?r.matrix:ic;r.shown=a,n.setMatrixAt(i,o),n.instanceMatrix.needsUpdate=!0,t===`lantern`&&(u.setMatrixAt(i,o),u.instanceMatrix.needsUpdate=!0),t===`stair`&&g()})}return{group:r,occupy:v,update:_}}var yc={x:-1.55,y:.51,z:1.87},bc={y:2.13,z:.31,rake:-.27,bore:1.105},xc={y:3.78,z:bc.z+1.64*Math.sin(bc.rake)},{PI:Sc,cos:Cc,sin:wc}=Math,Tc=`#fff0ce`,Ec=`#fff7df`,Dc=`#efb54e`,Oc=`#a65524`,kc=`#203751`,Ac=`#1a2336`,jc=`#d5bfa5`;function Mc(...e){let t=[];for(let[n,r,i,a,o=0,s=0]of e){let e=r/2,c=i/2;for(let[r,i]of[[-e+a,-c],[-e,-c+a],[-e,c-a],[-e+a,c],[e-a,c],[e,c-a],[e,-c+a],[e-a,-c]])t.push(o+r,n,s+i)}let n=[],r=(e.length-1)*8;for(let e=1;e<7;e++)n.push(0,e+1,e,r,r+e,r+e+1);for(let e=0;e<r;e+=8)for(let t=0;t<8;t++){let r=e+t,i=e+(t+1)%8;n.push(r,i,i+8,r,i+8,r+8)}let a=new O;return a.setAttribute(`position`,new i(t,3)),a.setIndex(n),a}function Nc(){let e=[],t=[];function n(n,r,i=0,a=0,o=0,s=1){let c=n.getAttribute(`position`),l=new L(r).multiplyScalar(s);for(let r=0;r<(n.index?.count??c.count);r++){let s=n.index?.getX(r)??r;e.push(c.getX(s)+i,c.getY(s)+a,c.getZ(s)+o),t.push(l.r,l.g,l.b)}}function r(){let n=new O;return n.setAttribute(`position`,new i(e,3)),n.setAttribute(`color`,new i(t,3)),n.computeVertexNormals(),n}return{add:n,finish:r}}function Pc(){let e=Nc(),t=Nc();e.add(Mc([.01,3.87,3.87,.32],[.09,4,4,.32],[.35,4,4,.32],[.43,3.88,3.88,.3]),kc),e.add(Mc([.11,3.995,3.995,.3],[.16,3.995,3.995,.3]),Ac),e.add(Mc([.345,3.997,3.997,.31],[.385,3.968,3.968,.32]),Dc),e.add(Mc([.43,1.32,1.26,.24],[.55,1.3,1.3,.22],[.68,1,.91,.14]),Tc,0,0,1.15);let n=(e,t)=>new ue(e*.9,e,t,4).rotateX(Sc/2);e.add(n(.355,.14),Oc,0,.51,1.92),e.add(n(.3,.09),Dc,0,.51,1.949),t.add(n(.171,.036),`#ffffff`,0,.51,1.982);for(let n of[-1,1]){for(let t of[-1.73,1.73])e.add(Mc([.31,.45,.45,.14],[.47,.45,.45,.14],[.56,.31,.31,.1]),Oc,n*1.73,0,t),e.add(Mc([.47,.37,.37,.11],[.55,.32,.32,.09],[.59,.235,.235,.07]),Dc,n*1.73,0,t);e.add(new le(1.1,.053,.08),Dc,n*.89,.455,1.81),e.add(new le(.38,.055,.08).rotateY(n*.63),Dc,n*1.56,.455,1.71);let r=n*1.57;e.add(Mc([.42,.84,1.44,.19],[.55,.84,1.44,.19],[.61,.76,1.35,.14]),jc,r,0,.2),e.add(Mc([.55,.78,1.34,.14],[1.33,.689,1.18,.13],[1.62,.48,.88,.1,.08*n,-.06],[1.95,.62,.96,.16,.075*n,-.07],[2.17,.6,.92,.14,.075*n,-.07],[2.27,.48,.72,.12,.075*n,-.07]),Tc,r,0,.2),e.add(Mc([.55,.119,1.32,.026],[1.33,.119,1.17,.026,n*.05],[1.62,.119,.91,.026,n*.235,-.056],[2.1,.119,1.03,.026,n*.18,-.07]),Dc,r-n*.356,0,.2);for(let i of[-1,1]){let a=Mc([.7,.29,.08,.031],[1.26,.27,.08,.031,n*.011,-i*.06],[1.37,.175,.08,.03,n*.04,-i*.08]);e.add(a,Ac,r+n*.054,0,.2+i*.65),t.add(Mc([.77,.142,.036,.015],[1.25,.14,.036,.015,n*.01,-i*.05]),`#ffffff`,r+n*.054,0,.2+i*.695)}let i=r+n*.12;e.add(new ue(.19,.215,.11,12),Oc,i,2.31,.13),e.add(new ue(.195,.19,.067,12),Dc,i,2.398,.13),e.add(new ue(.176,.195,.046,12),Ec,i,2.45,.13),t.add(new ue(.139,.151,.23,12),`#bcdbec`,i,2.581,.13),t.add(new ce(.14,12,5,0,2*Sc,0,Sc/2).scale(1,.68,1),`#ffffff`,i,2.693,.13),t.add(new le(.032,.15,.024),`#ffffff`,i-.046,2.595,.268,3.4)}let{x:r,y:i,z:a}=yc;return e.add(new ue(.205,.2,.22,12).rotateX(Sc/2),Ac,r,i,a-.159),e.add(new ue(.176,.185,.097,12).rotateX(Sc/2),Dc,r,i,a-.025),t.add(new ce(.135,12,8).scale(1,1,.88),`#ffffff`,r,i,a),{shell:e.finish(),lights:t.finish()}}function Fc(){let e=Nc(),t=Nc(),n=e=>new p(e.map(([e,t])=>new pe(e,t)),48).rotateX(Sc/2);e.add(n([[1.1,-.134],[1.185,-.245],[1.482,-.245],[1.56,-.142],[1.56,.142],[1.482,.245],[1.185,.245],[1.1,.134],[1.1,-.134]]),Tc);for(let t of[-1,1])e.add(n([[1.401,-.018],[1.38,.015],[1.295,.015],[1.27,-.018]]).rotateY(t===1?0:Sc),Dc,0,0,t*.25);function r(e,t,n,r,i){let a=Mc([0,e,t,n],[i,e-.055,t-.055,n*.74]).rotateX(Sc/2),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++)o.setX(e,o.getX(e)*(1+.58*o.getY(e)));return a.translate(0,0,r)}let i=1.375;for(let e of[-1,1]){let n=t=>t.rotateY(e===1?0:Sc);t.add(n(r(.435,.46,.053,.363,.025)),`#82a1c0`),t.add(n(r(.383,.407,.045,.387,.024)),`#ffffff`,0,0,0,1.38),t.add(n(r(.329,.353,.039,.41,.012)),`#ffffff`,0,0,0,1.76),t.add(n(new le(.166,.026,.009).translate(-.035,.115,.425)),`#ffffff`,0,0,0,4.2)}for(let t=0;t<12;t++){let n=t*2*Sc/12,a=Mc([1.095,.52,.505,.072],[1.17,.59,.562,.062],[1.62,.809,.562,.08],[1.692,.777,.515,.076]);e.add(a.rotateZ(-n),t%3==0?Ec:Tc);for(let a of[-1,1]){let o=e=>e.rotateY(a===1?0:Sc).translate(0,i,0).rotateZ(-n);e.add(o(r(.7,.652,.076,.254,.063)),Tc),e.add(o(r(.594,.57,.071,.313,.037)),t%3==0?Dc:jc),e.add(o(r(.47,.485,.067,.345,.017)),Oc)}}let a=Mc([1.643,.263,.42,.04],[1.778,.205,.29,.032]);return e.add(a,Dc),{shell:e.finish(),glass:t.finish(),centre:i}}var Ic=Pc(),Lc=Fc(),Rc=new T({vertexColors:!0,roughness:.36,metalness:.13}),zc=new j({vertexColors:!0,toneMapped:!1});function Bc(){let e=new m,t=new m;e.name=`Evacuation Gate`,t.position.set(0,bc.y,bc.z),t.rotation.x=bc.rake;let n=new P(Ic.shell,Rc),r=new P(Lc.shell,Rc);for(let e of[n,r])e.castShadow=e.receiveShadow=!0;let i=new P(Ic.lights,zc.clone()),a=new re,o=new c(Lc.glass,zc,12);o.name=`Gate charge cells`;for(let e=0;e<12;e++){let t=e*2*Sc/12;a.makeRotationZ(-t).setPosition(Lc.centre*wc(t),Lc.centre*Cc(t),0),o.setMatrixAt(e,a)}return t.add(r,o),e.add(n,i,t),{machine:e,ring:t,lamps:i.material,cells:o}}function Vc(){let e=new x({uniforms:{uTime:{value:0},uCharge:{value:0},uReady:{value:0},uWave:{value:0},uFlash:{value:0},uTint:{value:new L(Q.lilac)},uFlood:{value:0},uOff:{value:0}},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      varying vec2 vUV;
      void main(){
        vUV=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 vUV;
      uniform float uTime,uCharge,uReady,uWave,uFlash,uFlood,uOff;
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
        color=mix(color,vec3(.078,.041,.008)+uTint*(.13+.8*stream+.4*lip),uOff);
        // A narrow coral eddy in a dark pool while the steps are flooded.
        float coal=(1.-smoothstep(.01,.16,r))+.7*crest+.18*stream;
        color=mix(color,vec3(.018,.012,.032)+vec3(1.,.095,.04)*coal,uFlood);
        alpha=mix(alpha,.98,uFlood);
        gl_FragColor=vec4(color,alpha);
        #include <colorspace_fragment>
      }`}),t=new P(new k(bc.bore,48),e);return t.name=`Gate aperture`,t.renderOrder=2,t.visible=!1,t}var Hc={height:36,core:.7,coreAlpha:.6,ribbon:.16,ribbonAlpha:.38,radius:.62,minPx:2,near:[8,24],far:[240,340],endOn:[.86,.97],motes:18,guide:.5},Uc={height:9,core:.9,coreAlpha:.16,ribbon:0,ribbonAlpha:0,radius:0,minPx:1.5,near:[6,18],far:[200,300],endOn:[.86,.97],motes:6,guide:0},Wc={minimum:.06,charging:.62,flooded:.3,beadSpeed:1.1,waveSeconds:.9},Gc={link:`#eee7ff`,charging:`#c377ff`,attacked:`#c377ff`,ready:`#36ffcb`,off:`#ffcb32`,goo:`#ff6248`},Kc=32,qc=96,Jc=64,Yc=192,Xc=1344,Zc={none:0,wisp:1,halos:2,helix:3};function Qc(e){let t=[],n=[];function r(e,r){for(let i=0;i<=e;i++){let a=t.length/3;t.push(i/e,-1,r,i/e,1,r),i<e&&n.push(a,a+1,a+2,a+1,a+3,a+2)}}r(Kc,0),e.guide&&(r(qc,1),r(qc,2),r(Jc,3));let a=new O;return a.setAttribute(`position`,new i(t,3)),a.setIndex(n),a.boundingSphere=new ie(new w(0,e.height/2,0),e.height/2+(e.guide?8:1)),a}var $c=`
  uniform vec2 uNear, uFar, uEndOn;
  uniform float uTime, uHeight, uFull, uPixels, uDetail, uPillar;
  uniform vec3 uColor;
  varying vec3 vWorld;
  // Per fragment, including halos, motes and the faint line above the fill.
  float safeFade(){
    vec3 ray=cameraPosition-vWorld;
    float d=length(ray);
    float endOn=abs(ray.y)/max(.0001,d);
    return smoothstep(uNear.x,uNear.y,d)*(1.-smoothstep(uEndOn.x,uEndOn.y,endOn));
  }
  float detailFade(){
    return uDetail*(1.-smoothstep(uFar.x,uFar.y,distance(cameraPosition,vWorld)));
  }
`,el=`
  ${$c}
  float pixelsPerUnit(vec4 clip){ return projectionMatrix[1][1]*.5*uPixels/max(.001,clip.w); }
`,tl=`
  ${el}
  uniform float uWidth, uMinPx, uRibbon, uRadius, uMode, uWave, uGround;
  varying float vSide, vStrand, vT, vFade, vEdge;
  void main(){
    float t=position.x, side=position.y, strand=position.z;
    vT=t; vSide=side; vStrand=strand; vFade=1.;
    vec3 p=modelMatrix[3].xyz;
    vec3 across=cross(vec3(0.,1.,0.),cameraPosition-p);
    across=length(across)<.0001?vec3(1.,0.,0.):normalize(across);
    float width=uWidth, minimum=uMinPx;
    float phase=(strand-1.)*3.141593;
    float h=t*uFull;
    if(strand<.5){
      p.y+=h*length(modelMatrix[1].xyz);
    }else if(strand>2.5 || uMode==2.){
      // Both charging halos climb the tip. The last strip is a single
      // expanding wave, measured from terrain, independent of the plinth.
      bool wave=strand>2.5;
      float f=wave?uWave:fract(uTime*.55+(strand-1.)*.5);
      float r=wave?1.5+8.*f:.34+.45*f;
      p.y+=wave?uGround:uHeight-min(uHeight*.72,.22+1.65*(1.-f));
      across=vec3(sin(t*6.283185),0.,cos(t*6.283185));
      p+=r*across;
      width=wave?.28:.11; minimum=2.5;
      vFade=wave?.72*(1.-f):.68*sin(f*3.14159);
    }else if(uMode==1.){
      // Two soft veils twist into a single pale wisp just above the crown.
      p.y+=4.5*t;
      p+=across*(.64*sin(8.*t-1.8*uTime+phase*.4)*t);
      width=.12+.36*t; minimum=2.;
      vFade=.53*(1.-t)*(.85+.15*sin(uTime+phase+6.*t));
    }else{
      float spin=strand<1.5?1.:-1.;
      float a=phase+spin*(h*.58-uTime*.84)+.38;
      float r=uRadius*(1.-.4*t)*(.94+.16*sin(.9*h+phase));
      p+=vec3(cos(a)*r,h,sin(a)*r);
      width=uRibbon*(1.15+.43*sin(a+phase)); minimum=2.3;
      vFade=smoothstep(.0,1.2,h)*(1.-smoothstep(.44,.94,t))*(.84+.16*cos(2.*a));
    }
    float px=pixelsPerUnit(projectionMatrix*viewMatrix*vec4(p,1.));
    // The inner quarter is the needle. Reserve at least two actual pixels
    // for it even on the widest map. The remaining width feathers the edge.
    float body=strand<.5 && uPillar<.5?.24:.62;
    width=max(width,minimum/(body*px));
    vEdge=body;
    vWorld=p+across*side*width*.5;
    gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }
`,nl=`
  ${$c}
  varying float vSide, vStrand, vT, vFade, vEdge;
  uniform float uGuide, uAlpha, uRibbonAlpha, uMode, uDash, uBase, uFlash, uStill;
  uniform vec4 uBeads;
  uniform vec3 uWarning;
  float square(float x){return x*x;}
  float pulse(float k){return fract(sin(k*21.23)*3734.47);}
  void main(){
    float x=abs(vSide), h=vT*uFull;
    vec3 color=uColor;
    float alpha;
    if(vStrand>.5){
      float trim=1.-smoothstep(.22,1.,x);
      color=mix(color,vec3(1.),.38*trim);
      alpha=trim*vFade;
      if(vStrand<2.5){
        alpha*=detailFade();
        if(uMode==3.) alpha*=uRibbonAlpha;
      }
    }else if(uPillar>.5){
      // No hard core on a relic. Two pearly edges catch stray light.
      float veil=exp(-3.8*x*x)+.34*exp(-square((x-.62)*9.));
      float fall=smoothstep(0.,.14,vT)*(1.-smoothstep(.24,1.,vT));
      color=mix(color,vec3(1.),.44+.26*x);
      alpha=uAlpha*fall*veil;
    }else{
      float needle=1.-smoothstep(vEdge*.6,vEdge*1.36,x);
      float skirt=exp(-5.*x*x)*(1.-smoothstep(.7,1.,x));
      float profile=.73*needle+.27*skirt;
      float lit=1.-smoothstep(uHeight-.48,uHeight+.05,h);
      if(uDash>.5){
        float k=h/2.35;
        float blink=uStill>.5?1.:.6+.4*pulse(floor(k)+floor(uTime*6.));
        lit=(1.-smoothstep(.15,.22,abs(fract(k)-.5)))*blink;
      }
      float strength=mix(uGuide,1.,lit);
      float sparkle=0.;
      for(int i=0;i<4;i++){
        if(uBeads[i]>=0.)sparkle+=exp(-square((h-uBeads[i]*uHeight)/.43));
      }
      float cap=uMode==2.?exp(-square((h-uHeight)/.2)):0.;
      float light=lit*(.86+.14*cos(.72*h-3.2*uTime));
      color=mix(color,vec3(1.),min(.85,.38*light*needle+.6*sparkle+.58*cap+.25*uFlash));
      alpha=uAlpha*profile*strength+skirt*(.65*sparkle+.69*cap+.32*uFlash);
      // A bright broken edge keeps each dash distinct from the continuous
      // coral guide after downsampling against bright grass and water.
      alpha+=uDash*lit*skirt*.68;
      float warning=uBase*(1.-smoothstep(1.4,4.6,h))*(uStill>.5?1.:.72+.28*pulse(floor(uTime*9.)));
      color=mix(color,uWarning,warning);
      alpha+=.24*warning*skirt;
      alpha*=smoothstep(0.,.33,h)*(1.-smoothstep(.58,1.,vT));
    }
    alpha*=safeFade();
    if(alpha<.003) discard;
    gl_FragColor=vec4(color,min(alpha,.94));
    #include <colorspace_fragment>
  }
`;function rl(e,t,n){let r=[];for(let t=0;t<e;t++)r.push((t+.5)/e,t*2.39996,.7+.6*(t*.618%1));let a=new O;a.setAttribute(`position`,new i(r,3)),a.boundingSphere=new ie(new w(0,t/2,0),t/2+2);let o=new x({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
      ${el}
      varying float vA;
      void main(){
        float f=fract(position.x+uTime*(uPillar>.5?.17:.22)*position.z);
        float a=position.y+.6*uTime;
        float r=(.36+.65*f)*(1.-.48*uPillar);
        float h=f*uHeight*length(modelMatrix[1].xyz);
        vWorld=modelMatrix[3].xyz+vec3(cos(a)*r,h,sin(a)*r);
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
        gl_PointSize=clamp(.2*position.z*pixelsPerUnit(gl_Position),2.,7.);
        vA=sin(3.14159*f)*(1.-.52*uPillar);
      }`,fragmentShader:`
      ${$c}
      varying float vA;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float alpha=vA*exp(-3.*dot(p,p))*safeFade()*detailFade();
        gl_FragColor=vec4(mix(uColor,vec3(1.),.62),alpha);
        #include <colorspace_fragment>
      }`});return new f(a,o)}var il=class{root=new m;look;shared={uTime:{value:0},uHeight:{value:0},uFull:{value:0},uGuide:{value:0},uNear:{value:new pe},uFar:{value:new pe},uEndOn:{value:new pe},uColor:{value:new L},uWarning:{value:new L(Gc.goo)},uAlpha:{value:0},uPixels:{value:1e3},uMinPx:{value:0},uWidth:{value:0},uRibbon:{value:0},uRibbonAlpha:{value:0},uRadius:{value:0},uPillar:{value:0},uWave:{value:1},uGround:{value:0},uMode:{value:0},uDetail:{value:1},uStill:{value:0},uBase:{value:0},uDash:{value:0},uFlash:{value:0},uBeads:{value:new fe(-1,-1,-1,-1)}};core;motes;origin=new w;viewport=new pe;nextBead=0;moment=1/0;start=0;attacked=!1;lock=`link`;progress=0;reduced=!1;constructor(e){this.look=e;let t=this.shared;t.uNear.value.fromArray(e.near),t.uFar.value.fromArray(e.far),t.uEndOn.value.fromArray(e.endOn),t.uPillar.value=+!e.guide,t.uFull.value=e.height,t.uWidth.value=e.core,t.uMinPx.value=e.minPx,t.uRibbon.value=e.ribbon,t.uRibbonAlpha.value=e.ribbonAlpha,t.uRadius.value=e.radius,this.core=new P(Qc(e),new x({uniforms:t,vertexShader:tl,fragmentShader:nl,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0})),this.core.name=e.guide?`Gate beacon`:`Relic veil`,this.motes=rl(e.motes,e.height,t),this.core.renderOrder=5,this.motes.renderOrder=6,this.core.raycast=this.motes.raycast=()=>{},this.root.add(this.core,this.motes)}set(e,t,n=e===`attacked`){this.look.guide&&e===`ready`&&this.progress<1&&t>=1&&(this.moment=0,this.start=this.shared.uHeight.value),e!==`ready`&&(this.moment=1/0),this.progress=I.clamp(t,0,1),this.lock=e,this.attacked=n,e!==`charging`&&e!==`attacked`&&this.shared.uBeads.value.set(-1,-1,-1,-1)}deliver(){(this.lock===`charging`||this.lock===`attacked`)&&(this.shared.uBeads.value.setComponent(this.nextBead,0),this.nextBead=(this.nextBead+1)%4)}update(e,t,n,r=0){let i=this.shared,a=this.look,o=!a.guide,s=this.lock===`ready`,c=this.lock!==`link`,l=this.lock===`goo`,u=this.lock===`charging`||this.lock===`attacked`,d=this.reduced||this.lock===`off`&&!this.attacked;t&&(i.uPixels.value=t.getDrawingBufferSize(this.viewport).y,i.uMinPx.value=a.minPx*t.getPixelRatio()),this.moment=this.reduced?1/0:this.moment+e,i.uTime.value=d?0:i.uTime.value+e,i.uStill.value=+!!d,i.uGuide.value=s?0:a.guide,i.uColor.value.set(o?Q.lilac:Gc[this.lock]),i.uAlpha.value=a.coreAlpha*(o?s?1.7:1:s?1.16:1.34),i.uBase.value=+!!this.attacked,i.uDash.value=+!!l,i.uFlash.value=Math.max(0,1-this.moment/Q.chargeMoment),i.uWave.value=Math.min(1,this.moment/Wc.waveSeconds);let f=Math.max(Wc.minimum,Wc.charging*this.progress),p=Math.min(1,this.moment/Q.beamRiseSeconds);i.uHeight.value=o?a.height:s?I.lerp(this.start,a.height,p):c?(l?Math.max(f,Wc.flooded):f)*a.height:0;let m=i.uBeads.value;for(let t=0;t<4;t++){let n=m.getComponent(t);if(n<0)continue;let r=n+e*Wc.beadSpeed;m.setComponent(t,d||r>=1?-1:r)}let h=n?n.position.distanceTo(this.root.getWorldPosition(this.origin)):0;i.uDetail.value=1-I.smoothstep(r,Q.mapAcross,1.45*Q.mapAcross);let g=i.uDetail.value>0&&h<a.far[1]+a.height,_=o||!g||this.reduced?Zc.none:s?Zc.helix:c?u?Zc.halos:Zc.none:Zc.wisp;i.uMode.value=_,this.motes.visible=g&&!d&&(s||u),this.core.geometry.setDrawRange(0,i.uWave.value<1?1728:_?Xc:Yc)}dispose(){this.core.geometry.dispose(),this.core.material.dispose(),this.motes.geometry.dispose(),this.motes.material.dispose()}},al=new L(Q.lilac),ol=new L(Q.mint),sl=new L(Q.warning),cl=new L(Q.dark),ll=new L(`#ffffff`),ul=Math.PI*2,dl=new L(`#ffca42`),fl=.07;function pl(){let e=new m,{machine:t,ring:n,cells:r,lamps:i}=Bc(),a=Vc(),o=new il(Hc),s=a.material.uniforms;n.add(a),o.root.position.set(0,xc.y+Ps,xc.z),o.shared.uGround.value=fl-o.root.position.y,t.position.y=Ps,e.add(hc(),t,o.root);let c=new L,l={lock:`link`,progress:0,lit:0,delivered:0,attacked:!1},u=0,d=1/0,f=1/0,p=!0;function h(e,t){l.progress<1&&e.progress>=1&&e.lock===`ready`&&(d=0),e.progress<l.progress&&(d=f=1/0);let n=t?{...e,lock:`off`,attacked:!1}:e;n.lock!==`ready`&&(d=1/0),o.set(n.lock,n.progress,n.attacked),e.delivered>l.delivered+1e-6&&(f=0,o.deliver()),(l.lock!==n.lock||l.lit!==n.lit)&&(p=!0),l=n}function g(e,t,n,m,h=0){u+=e,d+=e,f+=e;let{lock:g,lit:_,progress:v,attacked:y}=l,b=g===`ready`,x=g===`off`,S=g===`goo`,C=g===`charging`||g===`attacked`,w=b?ol:S?sl:x?dl:al,T=b&&!t&&d<Q.cellLockSeconds,E=t?1:.64+.36*Math.cos(u*ul/Q.warningSeconds);t&&(d=f=1/0);let D=t||!C?0:Math.max(0,1-f/Q.deliverySeconds),O=b&&!t?Math.max(0,1-d/Q.chargeMoment):0;if(p||T||S||C){for(let e=0;e<12;e++)c.copy(cl),T&&d<e/12*Q.cellLockSeconds?c.copy(ll):S?c.lerp(sl,E):e<_?c.lerp(w,x?.5:g===`link`?.38:1):e===_&&C&&c.lerp(al,t?.35:.29+.21*Math.sin(u*ul/Q.pulseSeconds)),r.setColorAt(e,c);r.instanceColor.needsUpdate=!0,p=T}i.color.copy(cl).lerp(w,S?E:x?.5:C||b?1:0),y&&i.color.lerp(sl,E),!S&&!y&&i.color.lerp(ll,.65*D+.5*O),a.visible=b||C||S||x&&v>0,s.uFlood.value=+!!S,s.uOff.value=+!!x,s.uCharge.value=x?.2*v:v,s.uTime.value=t||x?0:u,s.uReady.value=+!!b,s.uTint.value.copy(w),s.uWave.value=D,s.uFlash.value=O,o.reduced=t,o.update(e,n,m,h)}return g(0,!0),{root:e,sync:h,animate:g,beam:o,lamps:i,get flooded(){return l.lock===`goo`}}}var ml=(e,t=.43,n=.17)=>new T({color:e,roughness:t,metalness:n}),hl=ml(`#fff4df`),gl=ml(`#c9c4b8`),_l=ml(`#dc443a`),vl=ml(`#922d2a`),yl=ml(`#ff9c33`),bl=ml(`#ffc269`),$=ml(`#374857`,.47,.26),xl=ml(`#23364e`,.38,.22),Sl=ml(`#2469be`,.29,.34),Cl=ml(`#4caffb`,.34,.2);Sl.emissive.setHex(469856);var wl=new T({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),Tl=new T({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),El=new L(`#ffb344`),Dl=.54,Ol=1.08,kl=-.8,Al=new T({vertexColors:!0,roughness:.43,metalness:.17}),jl=.33,Ml=1.04,Nl=`Dockrunner jet `;function Pl(e){let t=I.smootherstep(e,2.52,3.57),n=I.smootherstep(e,3.42,4.35),r=I.smootherstep(e,3.55,4.32);return{arm:1.067*t,travel:jl+Ml*n,height:.64+.57*r,pitch:-.14*r}}function Fl(e,t,n,r=0){let i=I.smootherstep(n,3.68,4.42);e.position.y=1.06-.45*I.smootherstep(n,3.55,4.32),e.rotation.x=-.44*(1-i)-.2*r,e.rotation.z=(t===0?-1:1)*(.18*(1-i)+.035*i)-.13*r}var Il=2.49,Ll=.2,Rl=[-1,1].flatMap(e=>[-1,1].map(t=>{let n=e*Math.SQRT1_2,r=t*Math.SQRT1_2,i=e*Il,a=t*Il;return{x:i,z:a,dx:n,dz:r,tip:{x:(i+n*Ll)*be,y:Dl*be,z:(a+r*Ll)*be}}}));function zl(e,t){let n=1/0,r=Rl[0].tip;for(let{tip:i}of Rl){let a=(e-i.x)**2+(t-i.z)**2;a<n&&(n=a,r=i)}return r}function Bl(e){let t=new Map;function n(e,n,r=0,i=0,a=0,o=0,s=0,c=0){let l=e.index?e.toNonIndexed():e;if(l!==e&&e.dispose(),(o||s||c)&&l.applyMatrix4(new re().makeRotationFromEuler(new u(o,s,c))),l.translate(r,i,a),n instanceof T&&n!==Sl&&n!==wl&&n!==Tl){let e=new Float32Array(l.attributes.position.count*3);for(let t=0;t<e.length;t+=3)n.color.toArray(e,t);l.setAttribute(`color`,new E(e,3)),n=Al}let d=t.get(n);d?d.push(l):t.set(n,[l])}return{box:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new me(e,t,r,1,Math.min(.15,.23*Math.min(e,t,r))),i,a,o,s,c,l,u),cylinder:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new ue(e,t,r,16),i,a,o,s,c,l,u),add:n,finish:()=>{for(let[n,r]of t){let t=r.length===1?r[0]:Et(r);if(r.length>1)for(let e of r)e.dispose();let i=new P(t,n);i.castShadow=i.receiveShadow=!0,e.add(i)}}}}function Vl(e){let t=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),n=[],r=[];function a(e,t,i){n.push(...e,...t,...i),r.push(e[0],e[2],t[0],t[2],i[0],i[2])}for(let e=0;e<t.length-1;e++)for(let n=0;n<8;n++){let r=t[e],i=t[e+1],o=(n+1)%8;a(r[n],r[o],i[n]),a(r[o],i[o],i[n])}let o=t[0],s=t.at(-1);for(let e=1;e<7;e++)a(o[0],o[e+1],o[e]),a(s[0],s[e],s[e+1]);let c=new O;return c.setAttribute(`position`,new i(n,3)),c.setAttribute(`uv`,new i(r,2)),c.computeVertexNormals(),c}function Hl(e,t){e.scale.setScalar(be),t.name=`Dockrunner command ship`;let n=Bl(e);n.box(5.18,.37,5.18,$,0,.185),n.box(5.04,.34,4.96,_l,0,.43),n.box(3.43,.22,4.63,gl,0,.64,.04),n.box(2.46,.08,4.62,xl,0,.773,.07),n.box(.66,.34,1.26,$,0,.973,.89),n.box(.43,.11,.08,bl,0,1.012,1.51);for(let e of[-.9,.9])n.box(.34,.18,4.22,$,e,.8,.24),n.box(.135,.035,3.95,bl,e,.91,.24),n.box(.06,.018,2.86,wl,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;n.box(.81,.4,3.36,vl,t,.66,.65),n.box(.66,.24,2.77,$,t,.88,.57),n.box(.75,.37,.45,hl,t,.84,2.09),n.box(.54,.17,.13,wl,t,1.05,2.22),n.box(.72,1.81,1.16,gl,t,1.5,-1.74),n.box(.79,.85,1.25,$,t,1.87,-1.74),n.box(.71,.81,1.03,hl,t,2.57,-1.82,-.12),n.box(.46,.19,.59,$,t,3,-1.81);for(let t of[-1.57,-1.91])n.box(.08,.47,.14,wl,e*2.48,1.9,t);n.cylinder(.48,.48,.73,$,t,Ol,kl,0,0,Math.PI/2),n.cylinder(.35,.35,.13,bl,e*2.46,Ol,kl,0,0,Math.PI/2),n.cylinder(.22,.22,.11,xl,e*2.52,Ol,kl,0,0,Math.PI/2)}let r=-1.87;n.box(2.42,1.23,1.31,xl,0,1.33,r),n.box(2.16,.83,.14,gl,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])n.box(1.33,.115,.16,$,0,e,-1.16);n.cylinder(.91,.97,.45,$,0,2.12,r),n.cylinder(.84,.93,.12,bl,0,2.39,r),n.cylinder(.88,.9,.16,$,0,3.53,r),n.cylinder(.66,.74,.19,gl,0,3.7,r),n.box(.93,.38,.55,$,0,3.8,r),n.box(.58,.14,.59,wl,0,3.83,r),n.box(.5,.07,.29,bl,0,4.01,r);for(let e of[-1,1]){let t=new M([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new w(t*e,n,r)));n.add(new ne(t,16,.146,10,!1),bl),n.box(.41,.7,.58,$,e*1.35,1.85,r);for(let t of[2.28,3.04])n.cylinder(.196,.196,.16,gl,e*1.35,t,r);n.cylinder(.18,.18,.13,hl,e*.59,3.82,r,0,0,Math.PI/2),n.box(.095,1.11,.15,bl,e*.72,2.94,-1.53)}for(let e of Rl){let t=Math.atan2(e.dx,e.dz),r=(r,i,a,o,s,c,l,u=0)=>{let d=new w(s,c,l).applyAxisAngle(new w(0,1,0),t);n.box(r,i,a,o,e.x+d.x,Dl+d.y,e.z+d.z,0,t,u)};r(.72,.61,.41,hl,0,0,-.106),r(.59,.43,.12,$,0,0,.112),r(.42,.33,.06,xl,0,0,.174),r(.24,.041,.19,Tl,0,.287,-.045),r(.21,.065,.027,Tl,0,0,.192)}n.box(.94,.09,.26,$,0,.62,2.38),n.finish();let i=new P(new ue(.8,.8,1.04,24),wl);i.position.set(0,2.95,r),i.receiveShadow=!0,e.add(i);let a=[-1,1].map(t=>{let n=new m;n.name=`Dockrunner cradle arm`,n.position.set(t*2.08,Ol,kl),e.add(n);let r=Bl(n);r.box(.72,2.17,.73,vl,0,.86,.48,.49),r.box(.77,1.7,.69,_l,0,1.11,.6,.49),r.box(.81,.68,.78,_l,0,1.78,.98,.46),r.cylinder(.27,.27,.87,$,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,gl,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new m;i.name=`Dockrunner sliding sleeve`,e.add(i);let a=Bl(i);a.box(.62,.42,1,vl,0,-.054,.5),a.box(.71,.46,.88,_l,0,.072,.44),a.box(.19,.035,.23,vl,0,.306,.23),a.box(.105,.04,.16,$,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,hl,0,.31,e);return a.finish(),{arm:n,sleeve:i}}),o=Bl(t);o.add(Vl([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),hl),o.add(Vl([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),Sl),o.box(.105,.026,.68,Cl,-.42,2.11,.58,.575),o.add(Vl([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),yl);for(let e of[-1,1]){let t=e*1.16;o.box(.31,.28,1.95,yl,t,1.2,.03,.105,e*.155),o.box(.24,.56,.87,yl,e*1.38,1.34,-.67,0,e*.09),o.box(.05,.2,.55,xl,e*1.515,1.37,-.67,0,e*.09),o.box(.77,.54,.49,xl,e*.392,1.1,1.79,.035,-e*.11),o.box(.29,.4,.87,yl,e*1.22,1.27,.64,.22,-e*.22),o.box(.46,.046,.16,hl,e*.34,2.387,-.22,.1)}o.box(.73,.18,1.02,$,0,.59,.53),o.box(1.37,.44,.28,xl,0,1.09,1.82),o.finish();let s=[-1,1].map((e,n)=>{let r=new m;r.name=Nl+n,r.position.set(e*.78,.61,-.3),t.add(r);let i=Bl(r);return i.cylinder(.38,.47,.22,$,0,-.015),i.cylinder(.45,.43,.35,gl,0,-.23),i.cylinder(.465,.48,.12,yl,0,-.43),i.cylinder(.337,.335,.043,wl,0,-.509),i.cylinder(.215,.215,.047,xl,0,-.524),i.finish(),r}),l=e=>{let n=Pl(e);t.position.set(0,n.height,n.travel),t.rotation.x=n.pitch;for(let{arm:e,sleeve:t}of a){e.rotation.x=n.arm;let r=Math.cos(n.arm),i=Math.sin(n.arm);t.position.set(e.position.x,Ol+1.78*r-.98*i,kl+1.78*i+.98*r);let a=t.position.y-1.1,o=2.1-t.position.z;t.rotation.x=Math.atan2(a,o),t.scale.z=Math.hypot(a,o)}s.forEach((t,n)=>Fl(t,n,e))},u=new c(new le(.23,.042,.17),new j({color:0xffffff}),3);u.name=`Dockrunner dispatch gauge`;let d=new re,f=new L(`#aaffde`),p=new L(`#274655`);for(let e=0;e<3;e++)u.setMatrixAt(e,d.makeTranslation((e-1)*.28,.683,2.38));u.visible=!1,e.add(u);let h=-1;function g(e,t){if(u.visible=!!e,!e)return;let n=t?3:Math.min(3,Math.floor(e.progress*3+1e-6));if(n!==h){h=n;for(let e=0;e<3;e++)u.setColorAt(e,e<n?f:p);u.instanceColor.needsUpdate=!0}}return l(0),{lamp:i,pose:l,setLaunch:g}}function Ul(e=!1){let{w:t,d:n}=Oe,{smoothstep:r}=I,a=[],o=[],s=[],c=Math.PI*2,l=[[0,0,0,0],[.29,.69,.01,.07],[.47,1,.035,.165],[.62,.96,.13,.26],[.72,1,.3,.41],[.83,1,.56,.64],[.9,1,.84,.83],[1,1,1.15,1],[1.12,1,2.9,1.5]];function u(t,n,i,a){let o=t+i*1.6,c=n+a*1.6,u=.61*Math.sin(.31*o-.19*c)+.43*Math.sin(.12*o+.46*c),d=.29*Math.cos(.82*o+.67*c)+.19*Math.sin(1.47*o-1.11*c),f=1-.5*(1-r(n,0,3))*(1-r(Math.abs(t-9),5,12)),p=r(a,0,1),m=Math.cos(.27*o-.39*c)+.36*Math.sin(.67*o+.81*c),h=(2.71+u+d)*f+p*(1.71+.56*m),g=.91*r(t,66,70),_=p*Math.min(.28*h,1.34+.42*m+.23*d),v=1.05+g+_,y=l.map(([r,s,l],u)=>{let f=Math.sin(u*1.14+.42*o-.37*c)*.039+Math.sin(.78*u)*m*.051,p=r+Math.min(r,.8)*(f+.04*d),y=l+Math.min(l,.42)*(.16*Math.sin(.41*o+.45*c+u*.83)+.18*d)+.12*Math.sin(Math.min(1,l)*Math.PI)*m;return new w(t+i*h*p,e&&u===0?0:g+_*s-v*y,n+a*h*p)});s.push(y)}let d=[[0,0],[t,0],[t,n],[0,n]];for(let e=0;e<4;e++){let[t,n]=d[e],[r,i]=d[(e+1)%4],a=Math.round(Math.hypot(r-t,i-n)/1.12),o=c*(e-1)/4;for(let e=0;e<a;e++)u(t+(r-t)*e/a,n+(i-n)*e/a,Math.cos(o),Math.sin(o));for(let e=0;e<7;e++){let t=o+c*e/28;u(r,i,Math.cos(t),Math.sin(t))}}for(let t=0;t<s.length;t++){let n=s[t],r=s[(t+1)%s.length],i=1+.11*Math.sin(t*.47)+.095*Math.cos(t*1.22),c=(e,t)=>{a.push(e[t].x,e[t].y,e[t].z),o.push(l[t][3],i)};if(e&&!n[0].equals(r[0])){let e=n[0].x,t=n[0].z,s=r[0].x,c=r[0].z;a.push(e,-.44,t,s,-.44,c,s,0,c,e,-.44,t,s,0,c,e,0,t);for(let e=0;e<6;e++)o.push(0,i)}for(let e=0;e<l.length-1;e++)n[e].equals(r[e])||(c(n,e),c(r,e),c(r,e+1)),c(n,e),c(r,e+1),c(n,e+1)}let f=new O;f.setAttribute(`position`,new i(a,3)),f.setAttribute(`sediment`,new i(o,2)),f.computeVertexNormals();let p=f.getAttribute(`normal`);for(let e=0;e<p.count;e++)o[e*2]===0&&p.setXYZ(e,0,1,0);let m=new T({roughness:1});m.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 sediment; varying vec2 bed; varying vec3 stone;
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
    `)};let h=new P(f,m);return h.name=`Tidecut shoreline`,h.receiveShadow=!0,h}function Wl(e){let t=R.cols*12,n=R.rows*12,r=new Float32Array(t*n),i=new Uint8Array(t*n*4);for(let i=0;i<n;++i)for(let n=0;n<t;++n)r[i*t+n]=e((n+.5)*2/12,(i+.5)*2/12);let a=79834,o=[1,2,4,8,14],s=()=>(a=Math.imul(1664525,a)+0x3c6ef35f>>>0)>>>24;for(let e=0;e<n;++e)for(let a=0;a<t;++a){let c=e*t+a,l=r[c],u=0,d=0;for(let i of o){let o=a>=i?r[c-i]:-1,s=e>=i?r[c-i*t]:-1,f=a+i<t?r[c+i]:-1,p=e+i<n?r[c+i*t]:-1;i<=4&&l-Math.min(o,s,f,p)>.55&&(u+=i===1?142:i===2?80:33);let m=Math.max(o,s,f,p)-l;m>Math.max(.45,i*.06)&&(d+=Math.min(1,m*.65)*(i<4?72:37))}i[c*4]=u,i[c*4+1]=Math.min(255,d),i[c*4+2]=s(),i[c*4+3]=128}let c=(e,r,a,o,s)=>{let c=Math.max(0,Math.floor(6*(e-a))),l=Math.min(t,6*(e+a)),u=Math.max(0,Math.floor(6*(r-a))),d=Math.min(n,6*(r+a)),f=Math.cos(o),p=Math.sin(o);for(let n=u;n<d;n++)for(let o=c;o<l;o++){let c=((o+.5)/6-e)/a,l=((n+.5)/6-r)/a,u=c*f+l*p,d=l*f-c*p+.11*u*u,m=1-I.smoothstep(u*u+d*d*6.4,.15,1),h=(n*t+o)*4+3;i[h]=Math.round(I.clamp(i[h]+s*m,0,255))}};for(let[e,t,n,r,i]of[[10,11,6.6,-.42,-1],[32,15,5.6,-.47,1],[9,32,8.7,-.29,1],[30,35,7,.28,-1],[46,24,7,-.93,-1],[20,45,7,-.48,-1],[35,52,5,-.51,1],[4,53,4,-.14,-1],[85,11,4,.34,1],[72,53,6,-.51,-1],[90,50,5,.36,1]])c(e,t,n,r,i*103),c(e+n*.36,t+n*.39,n*.52,r-.13,i*82);let l=new g(i,t,n);return l.generateMipmaps=!0,l.minFilter=ae,l.magFilter=C,l.needsUpdate=!0,l}var Gl=`
  vec2 lawnUV = p/vec2(${R.cols}.0, ${R.rows}.0);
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
`;function Kl(e){let t=new T({vertexColors:!0,roughness:.94,side:2});return t.customProgramCacheKey=()=>e?`tidecut-lane`:`tidecut-deck`,t.onBeforeCompile=t=>{t.vertexShader=`varying vec3 cut; varying float lane;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
cut = position; lane = ${e?`abs(normal.y)`:`0.0`};`),t.fragmentShader=`varying vec3 cut; varying float lane;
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
    `)},t}var ql;function Jl(){return ql??=Yl(ke)}function Yl(e){return{key:`tidecut-turf-v1`,mask:Wl(e),paint:Gl,walls:Kl(!1),road:Kl(!0)}}function Xl(e){St(e,-4.13,-.2,2.92,.91,1.36),St(e,-3.76,.71,2.25,1.06,1.07),St(e,-3.87,1.77,2.57,.56,1.25);let t=(e,t)=>[1.71-t*Math.cos(e),2.33+t*Math.sin(e)];for(let n=0;n<9;n++){let r=n*.205,i=r+.205;ht(e,[t(r,5.38),t(r,3.28),t(i,3.28),t(i,5.38)],1.04)}ht(e,[t(1.845,5.38),t(1.845,3.28),t(1.97,3.28),t(2.07,4.2),t(2.01,5.26)],1.03,0xcb7162),ct(e,e=>t(.62+1.26*e,5.37),35,1.24),lt(e,2.52,7.94,1.18,1.45),lt(e,2.91,7.61,-1.13,.93),lt(e,-1.69,6.63,1.2,.58),_t(e,.96,.44,.85,.55,.81),_t(e,-.24,.12,.58,.69,.65),ot(e,-.62,.68,.68)}function Zl(e){St(e,-1.58,-.21,3.16,.86,1.34),ht(e,[[-1.42,.65],[1.42,.65],[1.21,1.56],[-1.21,1.56]],1.18),St(e,-1.43,1.56,2.86,.36,1.26);for(let t of[-1.22,.59])St(e,t,1.92,.63,.82,.93),St(e,t,2.74,.63,.85,.91);ht(e,[[-1.25,3.59],[1.25,3.59],[1.57,4.11],[-1.57,4.11]],1.15,0xe59a6b),St(e,-1.68,4.11,3.36,.44,1.34),ct(e,e=>[3.39*e-1.7,4.52+.08*e],16,1.44),lt(e,-.99,4.73,1.41,.83),lt(e,1.3,4.77,-1.33,.71),_t(e,1.44,.98,.58,.53,.58),ot(e,1.35,1.56,.64)}function Ql(e){for(let[t,n,r,i]of[[-.4,.94,1.06,[-4.18,-1.89,.13,2.38,4.09]],[.54,.82,.97,[-4.09,-2.61,-.87,1.28,3.04]],[1.36,.77,.94,[-4.04,-1.8,.14,1.87]],[2.13,.61,1.06,[-4.17,-2.33,-.41]]])for(let a=1;a<i.length;a++)St(e,i[a-1],t,i[a]-i[a-1],n,r);ct(e,e=>[-4.17+3.75*e,2.73-.12*e],19,1.2),lt(e,-1.23,2.86,1.17,.77),lt(e,-3.39,2.95,-1.11,1.13),_t(e,3.19,.97,.74,.92,.72),_t(e,4.13,.32,.67,.68,.91),ot(e,2.72,1.29,.79),xt(e,2.71,1.44,.68,!0)}function $l(e){ht(e,[[-1.86,-.38],[.65,-.28],[.28,.47],[-2.1,.71]],1.37,8934241),ht(e,[[.65,-.28],[1.87,-.23],[2.12,.32],[.28,.47]],1.42,0xab625e),ht(e,[[-2.19,.7],[-.65,.53],[-.34,1.21],[-2.04,1.32]],1.55,0xd58464),ht(e,[[-.65,.53],[2.09,.31],[2.36,.88],[-.34,1.21]],1.58,0xcc6c5a),ht(e,[[-2.13,1.32],[2.39,.86],[2.2,1.29],[1.52,1.48],[-2.29,1.87]],1.62,0xf5ab77),ct(e,e=>[-2.26+4.49*e,1.85-.52*e],21,1.73),lt(e,-1.76,1.97,1.66,.72),lt(e,1.32,1.57,-1.68,.64),_t(e,1.74,1.68,.68,.43,.58),ot(e,1.04,1.68,.63)}function eu(e,t,n){let r=[];for(let[i,[a,o,s]]of n.entries()){let c=[];for(let n=0;n<16;n++){let r=n*ut/16;c.push(e.vertex(t+Math.cos(r)*o,a,Math.sin(r)*o,s,1-.16*Math.cos(2*r)))}i?e.band(r,c):e.cap(c,e.vertex(t,a,0,s)),i===n.length-1&&e.cap(c,e.vertex(t,a,0,s),!0),r=c}}function tu(e){_t(e,-.33,0,.78,.82,.77),_t(e,.61,.12,.58,.52,.57),_t(e,.12,.56,.42,.39,.45),dt(e,[[-.48,.21,.03,.19],[-.41,1.67,.02,.14],[-.54,2.68,0,.15],[-.34,3.23,0,.1]],9),dt(e,[[-.91,2.52,0,.13],[.03,2.74,0,.11],[.88,2.68,0,.09],[1.15,2.85,0,.058]],7),dt(e,[[-.49,1.82,.02,.087],[.04,2.41,0,.081],[.31,2.72,0,.062]],6),e.grain=`satin`,eu(e,.68,[[1.27,.05,0xdc7044],[1.38,.13,0xff9632],[1.57,.04,0x9c5c37],[1.71,.04,5451835],[1.57,.38,7683635],[1.51,.44,0xffbd3d],[1.6,.45,0xffda73],[1.71,.35,0xd17927],[2.18,.27,0xffc241],[2.26,.09,0xffdb74],[2.68,.044,8931883]]),eu(e,.68,[[2.04,.42,1394521],[2.1,.44,2192238],[2.29,.21,4103307],[2.32,.08,0xffc241]]),ht(e,[[-1.63,2.31],[-1.05,2.58],[-.59,2.86],[-.56,3.14],[-1.15,2.99],[-1.84,2.89],[-1.38,2.66]],.11,0xd74732),e.grain=`leaves`,ot(e,-.69,.55,.72),xt(e,-.71,.59,.78,!1),xt(e,-.95,.43,.58,!0)}function nu(e,t){e.grain=`stone`;let n=t?1.37:1.04,r=t?.89:1.04,i=[[-.7,-1],[.58,-1],[1,-.58],[1,.52],[.61,1],[-.65,1],[-1,.54],[-1,-.55]],a=[0xab625e,0xd58464,0xe29260,0xe59a6b],o=[[-.85,.61],[-.51,1.04],[.18,.98],[.52,.68]],s;for(let c=0;c<o.length;c++){let[l,u]=o[c],d=i.map(([i,o],s)=>{let d=.94+.085*Math.sin(1.37*s+(t?.9:1.7));return e.vertex(n*i*u*d+.14*l,l+.12*i-.055*o,r*o*u*d-.065*l,a[c],.91+.14*(1+Math.cos(s*.79))*.5)});s&&e.band(s,d),s=d}e.cap(s,e.vertex(.15,.55,-.11,0xf5ab77),!0),e.grain=`leaves`}function ru(e,t,n=!1){let r=new vt(n);switch(e){case`aqueduct`:bt(r);break;case`arch`:st(r);break;case`tree`:ft(r,!!(t&1));break;case`rock`:yt(r);break;case`mesa-stone`:nu(r,!!(t&1));break;case`bush`:gt(r,!!(t&1));break;case`crescent`:Xl(r);break;case`column`:Zl(r);break;case`seawall`:Ql(r);break;case`turf`:$l(r);break;case`buoy`:tu(r);break;default:return null}return r.finish((n?`Orchard Jade `:`Whistlepine `)+e)}var iu=new WeakMap;function au(e,t=!1,n=Qe()){let r=new m;r.name=t?`Orchard Jade grove`:`Whistlepine grove`;let i=new Map;for(let e of n){let t=e.kind+`:`+Ct(e);i.has(t)||i.set(t,[]),i.get(t).push(e)}let a=[];for(let n of i.values()){let i=ru(n[0].kind,Ct(n[0]),t),o=new c(i.geometry,i.material,n.length);o.name=i.name,o.receiveShadow=o.castShadow=!0,o.raycast=()=>{};let s=i.geometry.boundingBox,l=n.map((t,n)=>{let{at:[r,i],lift:a,yaw:c,scale:l}=t,u=r*2,d=i*2,f=I.degToRad(c),p=new re().makeRotationY(f).scale(new w(l,l,l)).setPosition(u,e(u,d)+a*2,d);o.setMatrixAt(n,p);let m=s.getCenter(new w).applyMatrix4(p),h=s.getSize(new w).multiplyScalar(l*.5),g=Math.cos(f),_=Math.sin(f),v=Math.abs(g)+Math.abs(_)+.1;return{prop:t,matrix:p,x:m.x,z:m.z,cos:g,sin:_,halfX:h.x+v,halfZ:h.z+v,visible:!0}});o.computeBoundingSphere(),r.add(o),a.push({mesh:o,pieces:l})}return iu.set(r,a),r}function ou(e,t,n){let r=iu.get(e);if(!r)return;let i=!1;for(let{mesh:e,pieces:n}of r){let r=!1;for(let e of n){let n=!0;for(let r of t){if(r.motion?.phase===`jump`)continue;let t=r.x-e.x,i=r.z-e.z;if(Math.abs(e.cos*t-e.sin*i)<=e.halfX&&Math.abs(e.sin*t+e.cos*i)<=e.halfZ){n=!1;break}}e.visible!==n&&(e.visible=n,r=!0)}if(r){i=!0,e.count=0;for(let t of n)t.visible&&e.setMatrixAt(e.count++,t.matrix);e.instanceMatrix.needsUpdate=!0}}if(i&&n){let e=[];for(let{pieces:t}of r)for(let n of t)n.visible&&e.push(n.prop);n(e)}}var su=new Map,cu=new WeakMap;function lu(e,t,n=2,r=!1,i=!1){let a=(r?i?`jade:`:`pine:`:``)+e.kind+`:`+Ct(e),o=su.get(a);if(!o){let t=r?ru(e.kind,Ct(e),i):null;if(!t){let n=new at;Tt(n,e),t=n.finish(e.kind)}o={mesh:t,refs:0},su.set(a,o)}let s=new m,c=o.mesh.clone();return c.material=o.mesh.material.clone(),s.name=(r?i?`Orchard Jade `:`Whistlepine `:`Tidecut `)+e.kind,s.userData.studioPropId=e.id,c.userData.studioPropId=e.id,s.position.set(e.at[0]*n,t+e.lift*n,e.at[1]*n),s.rotation.y=I.degToRad(e.yaw),s.scale.setScalar(e.scale*n/2),s.add(c),o.refs++,cu.set(s,{template:o,material:c.material}),s}function uu(e){let t=cu.get(e);t&&(cu.delete(e),t.material.dispose(),--t.template.refs===0&&t.template.mesh.geometry.dispose())}export{Kn as $,Va as A,kr as B,Ps as C,rs as D,ns as E,Yr as F,ar as G,nr as H,Fr as I,Zn as J,vr as K,Mr as L,ia as M,Xr as N,bo as O,zr as P,jn as Q,Lr as R,$s as S,as as T,yr as U,Or as V,_r as W,Jn as X,Wn as Y,Pn as Z,yc as _,Yl as a,mn as at,Zs as b,Nl as c,tn as ct,zl as d,At as dt,qn as et,Pl as f,Dt as ft,il as g,Uc as h,au as i,an as it,Ca as j,Za as k,Hl as l,qt as lt,pl as m,uu as n,sn as nt,Jl as o,dn as ot,Fl as p,Hn as q,ou as r,on as rt,Ul as s,Xt as st,lu as t,cn as tt,El as u,Kt as ut,vc as v,Es as w,Xs as x,Qs as y,wr as z};