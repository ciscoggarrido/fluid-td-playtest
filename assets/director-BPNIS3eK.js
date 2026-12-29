//# allFunctionsCalledOnLoad
import{Dt as e,Lt as t,U as n,an as r,ar as i,in as a,jr as o,on as s,pn as c,qt as l,ta as u}from"./three.core-DYovrwfO.js";import{i as d,t as f}from"./palette-C4cx_Vsy.js";import{b as p,s as m}from"./tuning-svp58Zyw.js";import{r as h}from"./structure-footprints-DUsoDvEc.js";var g={most:10,seconds:e=>.9+.2*Math.min(e,8)},_={gold:[1,.66,.2],core:[.16,.72,1]};function v({size:e,seed:t,age:n,hue:r}){let i=n/(.45+.07*e),a=Math.max(0,1-i),o=1+.12*Math.sin(n*61+t*9)*Math.sin(n*37+t*5);return{colour:_[r],power:n<0?0:6.5*e**.95*(.6*a**1.6*o+.4*Math.exp(-n*16)),reach:4+2*e,height:.5+.3*e+.25*e*Math.min(1,i)}}var y=3200,b={smoke:0,dust:1,flash:2,spark:3,gloom:4,arc:5,wave:6,web:7,sheet:8,bar:9,dome:10,fire:11,screw:12,beam:13,orb:14,twist:15,crest:16,flame:17},x={gold:0,violet:1,water:2,ember:3,pyro:4,electro:5,cryo:6,bow:7},S=`
  attribute vec4 start, way, body, more;
  uniform float clock;
  varying vec2 at;
  varying vec4 look;
  varying vec3 sun;
  varying float kind, odd, clear, hue;
  void main(){
    float t = clock - start.w, p = t / body.z;
    at = position.xy; hue = floor(more.x / 32.); kind = more.x - 32. * hue; odd = fract(sin(start.w * 91.7 + start.x * 7.3 + start.z * 3.1) * 4375.5) * 40.;
    if (p < 0. || p >= 1.) { gl_Position = vec4(0., 0., 2., 1.); return; }
    float brake = way.w, gone = brake > 0. ? (1. - exp(-brake * t)) / brake : t;
    if (kind > 9.5 && kind < 10.5) {
      float wide = mix(body.x, body.y, 1. - pow(1. - p, 2.5)) * .5;
      vec4 spot = modelViewMatrix * vec4(start.xyz, 1.);
      vec2 off = position.xy * wide; spot.xy += off;
      look = vec4(wide, p, more.w, start.w); clear = (start.y - body.w + dot(off, (modelViewMatrix * vec4(0., 1., 0., 0.)).xy)) / wide;
      // How far the camera looks down says how flat the front rim lies. Towards the eye, so that neither ground nor owner hides it.
      if (more.z > .5) { clear = 9. + abs((modelViewMatrix * vec4(0., 1., 0., 0.)).z); spot.xyz *= 1. - wide / length(spot.xyz); }
      gl_Position = projectionMatrix * spot; return;
    }
    if (kind > 7.5 && kind < 8.5) {
      // Up fast, then it falls back into itself.
      float high = sin(3.1416 * pow(p, .62)), up = position.y * .5 + .5;
      vec3 foot = start.xyz + way.xyz * vec3(.35, 0., .35) * p;
      vec4 one = modelViewMatrix * vec4(foot, 1.), two = modelViewMatrix * vec4(foot + way.xyz * high, 1.);
      vec4 spot = mix(one, two, up); vec2 to = two.xy - one.xy; to /= max(.001, length(to));
      spot.xy += vec2(to.y, -to.x) * position.x * mix(body.x, body.y, up * (.4 + .6 * p)) * .5;
      look = vec4(length(way.xyz) / max(.1, body.x), p, more.w, start.w); clear = 9.; gl_Position = projectionMatrix * spot; return;
    }
    if (kind > 5.5 && kind < 7.5) {
      float wide = mix(body.x, body.y, kind < 6.5 ? 1. - (1. - p) * (1. - p) : p) * .5;
      vec4 spot = modelViewMatrix * vec4(start.xyz + vec3(position.x * wide, .1, -position.y * wide), 1.);
      // Towards the eye, so that the grass is under it.
      spot.xyz *= 1. - .5 / length(spot.xyz);
      look = vec4(wide, p, more.w, start.w); clear = 9.; gl_Position = projectionMatrix * spot; return;
    }
    if (kind > 4.5 && kind < 9.5 || kind > 11.5 && kind < 13.5) { // An arc, a bar, or light that is held.
      vec4 one = modelViewMatrix * vec4(start.xyz, 1.), two = modelViewMatrix * vec4(start.xyz + way.xyz, 1.);
      vec2 to = two.xy - one.xy; to /= max(.001, length(to));
      vec4 spot = mix(one, two, position.x * .5 + .5); spot.xy += vec2(-to.y, to.x) * position.y * mix(body.x, body.y, p) * .5;
      look = vec4(length(way.xyz) / body.x, p, more.w, start.w); clear = 9.; gl_Position = projectionMatrix * spot; return;
    }
    if (kind > 16.5) {
      // Tongues that shoot up from their foot, lean with the way they go and shrink back.
      float up = position.y * .5 + .5, high = more.y * smoothstep(-.05, .3, p) * (1. - .35 * smoothstep(.5, 1., p)); vec3 foot = start.xyz + way.xyz * gone;
      vec4 one = modelViewMatrix * vec4(foot, 1.), two = modelViewMatrix * vec4(foot + vec3(way.x * .16, high, way.z * .16), 1.), spot = mix(one, two, up);
      vec2 to = two.xy - one.xy; to /= max(.001, length(to)); spot.xy += vec2(to.y, -to.x) * position.x * mix(body.x, body.y, p) * .5;
      look = vec4(more.y / max(.1, body.x), p, more.w, t); clear = 9.; gl_Position = projectionMatrix * spot; return;
    }
    if (kind > 15.5) {
      // It rises quickly, leans over as it goes, and sinks.
      vec3 to = normalize(way.xyz * vec3(1., 0., 1.)), side = vec3(-to.z, 0., to.x); float up = position.y * .5 + .5, high = more.y * smoothstep(0., .22, p) * (1. - smoothstep(.62, 1., p));
      vec4 spot = modelViewMatrix * vec4(start.xyz + way.xyz * gone + side * position.x * mix(body.x, body.y, p) * .5 + vec3(0., high * up, 0.) + to * up * up * high * (.15 + .7 * p), 1.);
      look = vec4(mix(body.x, body.y, p) / max(.1, more.y), p, more.w, start.w + start.x + start.z); clear = 9.; gl_Position = projectionMatrix * spot; return;
    }
    if (kind > 14.5) {
      vec4 one = modelViewMatrix * vec4(start.xyz, 1.), two = modelViewMatrix * vec4(start.xyz + way.xyz, 1.), spot = mix(one, two, position.y * .5 + .5);
      spot.x += position.x * body.y * .5; look = vec4(length(way.xyz) / body.y, p, more.w, clock); clear = body.x / body.y; gl_Position = projectionMatrix * spot; return;
    }
    vec3 where = start.xyz + way.xyz * gone; where.y -= .5 * more.y * t * t;
    vec3 fast = way.xyz * exp(-brake * t); fast.y -= more.y * t;
    float size = mix(body.x, body.y, 1. - exp(-4. * p)) * .5;
    look = vec4(more.z - p * 2.6, p, more.w, start.w);
    if (kind > 10.5 && kind < 11.5) { kind = 0.; look.x = more.z * (1. - p * p); look.w = -1.; }
    sun = normalize((viewMatrix * vec4(-.52, .74, .42, 0.)).xyz);
    vec4 center = modelViewMatrix * vec4(where, 1.);
    vec2 along = vec2(1., 0.), wide = vec2(size);
    if (kind > 2.5) {
      vec3 seen = (viewMatrix * vec4(fast, 0.)).xyz; float len = length(seen.xy);
      if (len > .001) along = seen.xy / len;
      wide.x *= kind > 3.5 ? 1. + min(.9, length(fast) * .06) : 1. + length(seen) * .9;
      if (kind > 3.5) wide *= 1. - smoothstep(.7, 1., p);
    } else { float a = odd * 3. + (fract(odd) - .5) * t * 2.; along = vec2(cos(a), sin(a)); }
    if (kind == 2.) center.xyz *= 1. - size / length(center.xyz);
    vec2 off = mat2(along, vec2(-along.y, along.x)) * (position.xy * wide);
    clear = kind > 1.5 || body.w < -900. ? 9. : (where.y - body.w + dot(off, (modelViewMatrix * vec4(0., 1., 0., 0.)).xy)) / size;
    center.xy += off;
    gl_Position = projectionMatrix * center;
  }`,C=`
  varying vec2 at;
  varying vec4 look;
  varying vec3 sun;
  varying float kind, odd, clear, hue;
  float grain(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    vec4 h = fract(sin(vec4(0., 1., 57., 58.) + dot(i, vec2(1., 57.))) * 43758.5453);
    return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
  vec3 gold(float heat){ return heat > .6 ? mix(vec3(1.25, .68, .09), vec3(2.1, 1.9, 1.3), smoothstep(.6, 1.2, heat)) : mix(vec3(.24, .09, .008), vec3(1.25, .68, .09), smoothstep(.1, .6, heat)); }
  // Water and the gels (goo/spray-colors.ts): deep inside, and where the light comes through.
  bool wet(){ return hue > 1.5 && hue < 2.5 || hue > 3.5 && hue < 6.5; }
  vec3 deep(){ return hue < 2.5 ? vec3(.03, .3, .34) : hue < 4.5 ? vec3(.5, .05, .11) : hue < 5.5 ? vec3(.05, .34, .2) : vec3(.2, .3, .5); }
  vec3 pale(){ return hue < 2.5 ? vec3(.36, .8, .82) : hue < 4.5 ? vec3(1., .42, .22) : hue < 5.5 ? vec3(.62, .9, .3) : vec3(.8, .9, 1.); }
  // The same heat in another family's colours.
  vec3 glow(float heat){
    if (hue < .5) return gold(heat);
    if (hue > 6.5) return heat > .6 ? mix(vec3(.05, .5, 1.5), vec3(1.5, 2., 2.4), smoothstep(.6, 1.2, heat)) : vec3(.05, .5, 1.5) * smoothstep(0., .6, heat);
    vec3 body = hue < 1.5 ? vec3(.42, .24, 1.7) : hue < 2.5 ? vec3(.03, .62, .7) : hue < 3.5 ? vec3(1.5, .26, .02) : pale() * pale(), core = hue < 1.5 ? vec3(1.9, 1.7, 2.6) : hue < 2.5 ? vec3(1.1, 1.75, 1.8) : hue < 3.5 ? vec3(2.1, 1.3, .5) : pale() + .8;
    return heat > .6 ? mix(body, core, smoothstep(.6, 1.2, heat)) : body * smoothstep(0., .6, heat);
  }
  void main(){
    float far = length(at), p = look.y;
    vec4 paint;
    if (kind < 1.5) {
      float rough = .62 * grain(at * 1.9 + odd) + .38 * grain(at * 4.1 + odd * 1.7);
      float there = (1. - smoothstep(.6, .92, far + (rough - .5) * .8)) * smoothstep(p * .85 - .16, p * .85 + .14, rough * 1.15) * look.z * smoothstep(0., .55, clear);
      if (there < .004) discard;
      vec3 n = normalize(vec3(at + (rough - .5) * .8, sqrt(max(.05, 1. - min(1., far * far)))));
      vec3 color = (kind > .5 ? vec3(.27, .205, .145) : wet() ? mix(pale(), vec3(.5), .35) * .85 : hue > 2.5 ? vec3(.035, .034, .045) : vec3(.125, .135, .155)) * (.38 + 1.05 * max(0., dot(n, sun)));
      float heat = look.w < 0. ? look.x + (rough - .52) * 1.9 - far * .42 : look.x + (rough - .5) * .9 - far * .3, hot = smoothstep(.05, .35, heat);
      paint = vec4(mix(color, glow(heat), hot) * there, there * (1. - .3 * hot));
    } else if (kind < 2.5) {
      float star = exp(-abs(at.y) * 22.) * exp(-abs(at.x) * 3.2) + exp(-abs(at.x) * 22.) * exp(-abs(at.y) * 3.2);
      paint = vec4(glow(1.3 - far) * (exp(-far * far * 8.) + .5 * star) * (1. - p) * (1. - smoothstep(.75, 1., far)) * look.z, 0.);
    } else if (kind < 3.5) {
      float line = (1. - smoothstep(.2, 1., abs(at.y))) * (1. - smoothstep(.5, 1., abs(at.x)));
      paint = vec4(glow(1.2 - p * .9) * line * (1. - smoothstep(.6, 1., p)) * look.z, 0.);
    } else if (kind > 16.5) {
      // Fire that stands: white-gold at its foot, deep gold at the tips, torn into tongues that run upwards.
      float up = at.y * .5 + .5, x = at.x + odd * 3., n = .62 * grain(vec2(x * 2.3, up * look.x * 1.5 - look.w * 3.4)) + .38 * grain(vec2(x * 5.2, up * look.x * 3.4 - look.w * 7.));
      float side = abs(at.x + (n - .5) * .7 * up), wide = .95 - .62 * up * up, tear = up * .74 - .16 + .75 * smoothstep(.35, 1., p);
      float cover = smoothstep(tear, tear + .09, n) * (1. - smoothstep(wide - .3, wide, side)) * smoothstep(.02, .3, up + (n - .5) * .4) * smoothstep(0., .14, up) * look.z; if (cover < .01) discard;
      // Its own colours: the shared gold turns to custard where this much of it lies on top of itself.
      float edge = smoothstep(tear + .02, tear + .34, n) * (1. - smoothstep(wide - .5, wide - .05, side)), heat = clamp(edge * 1.02 - up * .45 - p * .25 + (n - .5) * 1.1, 0., 1.);
      vec3 fire = mix(mix(vec3(.54, .19, .003), vec3(.94, .4, .012), smoothstep(0., .45, heat)), vec3(1.5, .95, .22), smoothstep(.6, 1., heat));
      if (hue > .5) fire = glow(heat);
      paint = vec4(fire * cover, cover * .96);
    } else if (kind > 15.5) {
      // A standing wave: deep at its foot, light through its shoulder, foam on its lip and in threads down its face.
      float up = at.y * .5 + .5, x = at.x * look.x, n = grain(vec2(x * 1.3 + look.w, up * 1.6 - p * 3.)), m = grain(vec2(x * 4.6 + look.w * 2., up * 2.6 - p * 7.));
      float lip = .8 + .3 * (n - .5) - .25 * smoothstep(.6, 1., p), whole = (1. - smoothstep(lip, lip + .1, up)) * (1. - smoothstep(.72, 1., abs(at.x) + .3 * (m - .5))) * look.z * (1. - smoothstep(.75, 1., p));
      float tear = smoothstep(.45, 1., p) * .9; whole *= smoothstep(tear - .15, tear + .1, .55 * n + .45 * m + .12);
      if (whole < .01) discard;
      float foam = clamp(smoothstep(lip - .34, lip - .04, up + .3 * (m - .5)) + smoothstep(.6, .78, m) * (.35 + .5 * p) + (1. - smoothstep(0., .22, up + .25 * (n - .5))) * .8, 0., 1.);
      paint = vec4(mix(mix(deep() * .8, pale() * vec3(.4, .85, .95), smoothstep(.2, .8, up) * (.35 + .65 * n)), mix(pale(), vec3(1.02), .75), foam), 1.) * whole * (.86 + .14 * foam);
    } else if (kind > 14.5) {
      // A funnel that sways: torn cloud that runs round it in slanting bands, thin enough at its far side to see light inside.
      float t = look.w, up = at.y * .5 + .5, bend = (sin(up * 3.2 - t * 2.6) * .11 + sin(up * 7.1 - t * 4.3) * .045) * (.25 + up), wide = mix(clear, 1., pow(up, 1.35)) * .74;
      float v = (at.x - bend) / wide; if (abs(v) > 1.25) discard;
      float turn = asin(clamp(v, -1., 1.)), climb = up * look.x * 3.4 + turn * .55;
      float big = grain(vec2(turn * 1.1 - t * 6.5, climb * 1.7 - t * 1.2)), mid = grain(vec2(turn * 2.4 - t * 11., climb * 4.1 - t * 2.)), fine = grain(vec2(turn * 5. - t * 19., climb * 10. - t * 3.));
      float near = .45 * big + .33 * mid + .22 * fine, skin = 1. - smoothstep(.78, 1.08, abs(v) + .5 * (near - .5)), ends = smoothstep(0., .06, up + .06 * (fine - .5)) * (1. - smoothstep(.66, .98, up + .4 * (near - .5))) * (1. - smoothstep(.86, .99, up));
      float band = smoothstep(.36, .66, near), cover = clamp(.68 + .5 * band, 0., .97) * skin * ends * look.z, light = .42 + .5 * max(0., .4 - v * .7) + .3 * smoothstep(.55, .75, near);
      vec3 body = wet() ? mix(deep(), mix(pale(), vec3(1.), .4), band) : mix(vec3(.10, .095, .19), vec3(.72, .71, .90), band);
      paint = vec4(body * light * cover + glow(.8) * smoothstep(.40, .28, near) * (1. - v * v) * skin * ends * look.z * .55, cover);
    } else if (kind > 13.5) {
      if (far > 1.) discard;
      // It boils and turns inside a hard edge.
      float a = look.w * 5. + far * 4., c = cos(a), s = sin(a), boil = .6 * grain(mat2(c, s, -s, c) * at * 6.) + .4 * grain(mat2(c, -s, s, c) * at * 13.);
      float body = 1. - smoothstep(.43, .5, far), rim = smoothstep(.26, .47, far) * body;
      paint = vec4((glow(.55 + .75 * boil) * body * (.25 + boil) + glow(.95) * rim * .9 + glow(.6) * pow(1. - far, 2.4) * .6) * look.z, 0.);
    } else if (kind > 12.5) {
      // A stream: it runs from the gun to the hit, white in the middle, torn at its skin.
      float x = (at.x * .5 + .5) * look.x, side = abs(at.y), flow = grain(vec2(x * 1.1 - look.w * 15., at.y * 2.1)), fine = grain(vec2(x * 3.1 - look.w * 31., at.y * 5.5));
      float edge = .5 + .22 * (flow - .5), core = 1. - smoothstep(edge * .12, edge * .5, side + .12 * (fine - .5)), skin = (1. - smoothstep(edge * .8, edge, side)) * smoothstep(.25, .75, .5 * flow + .5 * fine);
      paint = vec4((glow(1.2) * core * (.7 + .4 * fine) + glow(.72) * (.25 + skin) * step(side, edge) + glow(.55) * pow(max(0., 1. - side), 3.) * .3) * smoothstep(0., .3, x) * (1. - smoothstep(look.x - .35, look.x, x)) * look.z, 0.);
    } else if (kind > 11.5) {
      // Two threads round a needle, wide behind and a point in front. What turns towards us is brighter.
      float k = at.x * .5 + .5, side = abs(at.y), wide = smoothstep(0., .09, k) * pow(max(0., 1. - k), .6) * .84 + .03;
      vec3 sum = glow(1.15) * (1. - smoothstep(.02, .06, side)) + glow(.55) * (.2 * (1. - smoothstep(wide * .8, wide * 1.05, side)) + .16 * pow(max(0., 1. - side * 1.5), 4.));
      for (float i = 0.; i < 2.; i++) {
        float turn = k * look.x * 4.6 - look.w * 24. + i * 3.1416, slope = wide * cos(turn) * 2.3, d = abs(at.y - wide * sin(turn)) / sqrt(1. + slope * slope), front = .5 + .5 * cos(turn);
        sum += glow(.8 + .4 * front) * (1. - smoothstep(.03, .085, d)) * (.2 + .9 * front) + glow(.6) * pow(max(0., 1. - d * 3.), 4.) * (.08 + .4 * front);
      }
      paint = vec4(sum * smoothstep(0., .04, k) * (1. - smoothstep(.97, 1., k)) * look.z, 0.);
    } else if (kind > 9.5) {
      if (at.y < 0. && clear > 9. && clear < 10.01) far = length(vec2(at.x, at.y / (clear - 9.)));
      if (far > 1.) discard;
      // A skin that is seen from the side: bright at its rim, almost nothing in the middle.
      float rough = grain(at * 3.2 + odd), rim = pow(far, 7.) * (1. - smoothstep(.93, 1., far)), left = (1. - p) * (1. - p) * look.z * smoothstep(0., .12, clear);
      paint = vec4((mix(glow(.95 - .7 * p), vec3(1.), .65) * rim * (.5 + .6 * rough) + vec3(.4) * (.05 + .1 * rough) * (1. - far)) * left, .08 * left);
    } else if (kind > 8.5) {
      // White-hot and whole at first, then it tears into threads that drift apart.
      float x = at.x * look.x, thread = grain(vec2(x * .55 + odd, at.y * 2.6 + odd * 1.3)), side = abs(at.y + (thread - .5) * 1.1 * p);
      float core = 1. - smoothstep(.12 * (1. - p), .3 * (1. - p) + .05, side), halo = pow(max(0., 1. - side), 3.);
      float whole = mix(1., smoothstep(p * 1.25 - .15, p * 1.25 + .1, thread), smoothstep(.08, .35, p));
      paint = vec4((glow(1.35 - .75 * p) * core + glow(.62) * halo * .55) * whole * (1. - smoothstep(.7, 1., p)) * (1. - smoothstep(.97, 1., abs(at.x))) * look.z, 0.);
    } else if (kind > 7.5) {
      // Threads along the throw, torn into strands and drops towards the top and as it falls.
      float up = at.y * .5 + .5, side = abs(at.x), run = up * 1.6 - p * 2.4;
      float thread = .6 * grain(vec2(at.x * 5.5 + odd, run * 1.3 + odd)) + .4 * grain(vec2(at.x * 13. + odd * 2., run * 3.4));
      float tear = mix(.22, .62, pow(up, 1.3)) + .3 * smoothstep(.35, 1., p) + .3 * smoothstep(.45, 1., side);
      float cover = smoothstep(tear, tear + .12, thread) * smoothstep(0., .12, up) * (1. - smoothstep(.8, 1., side)) * look.z;
      if (cover < .01) discard;
      // Clear and deep where it is whole, white foam where it tears.
      float foam = clamp((1. - smoothstep(tear + .06, tear + .26, thread)) * .9 + .45 * smoothstep(.55, 1., up), 0., 1.);
      paint = vec4(mix(mix(deep(), pale() * vec3(.45, .85, .9), .15 + .5 * grain(vec2(at.x * 7. + odd, run * 2.))), mix(pale(), vec3(.98), .7), foam), 1.) * cover * (.72 + .25 * foam);
    } else if (kind > 6.5) {
      // Two nets of light that slide over each other.
      vec2 on = at * look.x; float t = look.y * 2.2 + look.w;
      float a = 1. - abs(2. * grain(on * .85 + vec2(t, odd)) - 1.), b = 1. - abs(2. * grain(on * 1.25 - vec2(odd, t * .8)) - 1.);
      paint = vec4(glow(.75) * (pow(a * b, 5.) * 2.2 + .04) * pow(max(0., 1. - far), 1.4) * sin(3.1416 * sqrt(p)) * look.z, 0.);
    } else if (kind > 5.5) {
      if (far > 1.) discard;
      vec2 way = at / max(.01, far); float rough = grain(way * 5. + odd) * .6 + grain(way * 13. + odd * 1.7) * .4;
      float crest = smoothstep(.12, 0., abs(far - .9 + .12 * rough)), back = smoothstep(.35, .85, far) * (1. - smoothstep(.86, .95, far)) * smoothstep(.5, .75, grain(at * look.x * 1.7 + odd));
      float left = (1. - p) * (1. - p) * look.z, white = clamp(crest * (.45 + rough) + back * .6, 0., 1.);
      paint = vec4(mix(pale() * .8, vec3(1.1), crest * .7), 1.) * white * left;
    } else if (kind > 4.5) {
      // It jumps to another path about thirty times a second.
      float beat = floor(p * 5. + look.w * 7.), x = (at.x + 1.) * .5 * look.x * 1.6, free = 4. * (at.x * .5 + .5) * (.5 - at.x * .5);
      float path = (grain(vec2(x * 1.3 + beat * 9.1, beat + 3.)) - .5) * 1.1 + (grain(vec2(x * 4.7 + beat * 5.3, beat + 11.)) - .5) * .5;
      float d = abs(at.y - path * min(1., free * 1.6)), line = 1. - smoothstep(.025, .085, d), halo = pow(max(0., 1. - d * 1.6), 5.);
      float on = (1. - smoothstep(.55, 1., p)) * (.55 + .45 * step(.3, fract(beat * .618 + look.w))) * look.z * (1. - smoothstep(.85, 1., abs(at.x)));
      paint = vec4((glow(1.25) * line + glow(.6) * halo * .42) * on, 0.);
    } else {
      float edge = 1. - smoothstep(.82, 1., far);
      if (edge < .02) discard;
      vec3 n = vec3(at, sqrt(max(0., 1. - far * far)));
      float gleam = pow(max(0., dot(n, normalize(sun + vec3(0., 0., 1.)))), 38.);
      if (wet()) paint = vec4((deep() * (.6 + .6 * n.y) + pale() * .69 * pow(1. - n.z, 2.) + vec3(1.3) * gleam) * edge, edge * .72);
      else paint = vec4((vec3(.004, .005, .012) + vec3(.02, .03, .06) * pow(1. - n.z, 2.) + vec3(.75, .8, .95) * gleam) * edge, edge);
    }
    gl_FragColor = paint;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,w=class{mesh;rows=[`start`,`way`,`body`,`more`].map(e=>({name:e,at:new a(new Float32Array(y*4),4)}));next=0;clock=1;until=0;constructor(){let t=new r,n=new o(2,2);t.setIndex(n.getIndex()),t.setAttribute(`position`,n.getAttribute(`position`));for(let{name:n,at:r}of this.rows)r.setUsage(e),t.setAttribute(n,r);t.instanceCount=0,this.mesh=new i(t,new u({name:`Puffs`,vertexShader:S,fragmentShader:C,uniforms:{clock:{value:0}},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201})),this.mesh.name=`Puffs`,this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.mesh.renderOrder=44}add(e,{at:t,speed:n,brake:r=0,fall:i=0,size:a,grown:o=a,life:s,heat:c=0,strength:l=1,floor:u=-999,hue:d=`gold`},f=0){let p=this.next,m=this.clock+f,[h,g,_,v]=this.rows;this.next=(p+1)%y,h.at.setXYZW(p,t.x,t.y,t.z,m),g.at.setXYZW(p,n?.x??0,n?.y??0,n?.z??0,r),_.at.setXYZW(p,a,o,s,u),v.at.setXYZW(p,b[e]+32*x[d],i,c,l);for(let{at:e}of this.rows)e.addUpdateRange(p*4,4),e.needsUpdate=!0;let S=this.mesh.geometry;S.instanceCount=Math.max(S.instanceCount,p+1),this.until=Math.max(this.until,m+s)}update(e){this.clock+=e,this.mesh.material.uniforms.clock.value=this.clock,this.mesh.visible=this.clock<this.until,this.mesh.visible||(this.next=this.mesh.geometry.instanceCount=0)}reset(){this.next=this.until=this.mesh.geometry.instanceCount=0,this.mesh.visible=!1}},T=.85,E=1.75,D={siege:3.6,artillerista:2.6,missile:1.7,carpet:1.5,bomber:0,drift:1,heavy:1.6,chorus:1.6},O={missile:6,carpet:3.6,chorus:4.2,artillerista:6},k=.3,A=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},j=(e,t)=>t.radius>=T&&d(e)===`blast`,M=class{lamps;constructor(e){this.lamps=e.map(e=>({lamp:e,colour:e.color.clone(),distance:e.distance,decay:e.decay,mine:0}))}show(e,t){let n=t>0?e.map(e=>({b:e,l:v(e)})).filter(e=>e.l.power>.4).sort((e,t)=>t.l.power*t.l.reach-e.l.power*e.l.reach):[];t/=Math.max(1,n.length)**.5;let r=0;for(let e of this.lamps){let{lamp:i}=e,a=i.intensity!==e.mine,o=a?void 0:n[r];if(o){r++;let{b:n,l:a}=o;i.color.setRGB(a.colour[0],a.colour[1],a.colour[2]),i.distance=a.reach,i.decay=1.6,i.position.set(n.x,n.y+a.height,n.z),i.intensity=e.mine=a.power*t}else e.mine&&=(i.color.copy(e.colour),i.distance=e.distance,i.decay=e.decay,a||(i.intensity=0),0)}}},N=1.5,P=class{look;lamps;live=new Map;seen=new Map;clock=0;shown=[];film=[];puffs=new w;root=new l;flying=new Map;share=1;gloom;own=new Set;onMuzzle;constructor(e,t,n){this.look=e,this.lamps=t,this.gloom=n;for(let t of e.root.children)t.renderOrder+=45;this.root.name=`Blasts`,this.root.add(e.root,this.puffs.mesh)}get list(){return this.shown}add(e,t,n,r=0,i=`gold`){if(this.seen.has(e))return;this.seen.set(e,this.clock);let a=e.lastIndexOf(`:`)+1;if(a){for(let[n,i]of this.live)if(Math.abs(i.born-this.clock+r)<.05&&Math.hypot(i.x-t.x,i.z-t.z)<N&&n.startsWith(e.slice(0,a)))return}let o=7;for(let t=0;t<e.length;t++)o=(o*31+e.charCodeAt(t))%9973;if(this.live.size>=g.most){let e=``,t=0;for(let[n,r]of this.live){let i=(this.clock-r.born)/g.seconds(r.size);i>t&&(t=i,e=n)}this.live.delete(e)}n=Math.min(9,Math.max(1.6,n));let s=this.gloom?.(t.x,t.z);this.live.set(e,{x:t.x,y:Math.max(t.y,s?.top??t.y),z:t.z,size:n,seed:o,born:this.clock-r,hue:i}),s&&s.depth>.06&&r<.3&&this.splash({x:t.x,y:s.top,z:t.z},n,o,Math.min(1,s.depth*2))}splash(e,t,n,r){let i=Math.round((10+4.5*t)*this.share*(.5+.5*r));for(let r=0;r<i;r++){let a=(r+A(n+r))/i*Math.PI*2,o=A(n+r*3.7),s=t*(.5+.9*A(n+r*5.3)),c=Math.sqrt(t)*(2.6+4.2*o),l=t*.14,u=t*(.035+.05*A(n+r*9.1)**2)+.05;this.puffs.add(`gloom`,{at:{x:e.x+Math.cos(a)*l,y:e.y,z:e.z+Math.sin(a)*l},speed:{x:Math.cos(a)*s,y:c,z:Math.sin(a)*s},fall:13,size:u,grown:u*.8,life:2*c/13},.02+.05*A(n+r*2.3))}}muzzle(e,t,n,r){if(!n)return;let i=t.x-e.x,a=t.z-e.z,o=Math.hypot(i,a)||1,s=i/o,c=a/o,l=this.share;this.onMuzzle?.(e,n),this.puffs.add(`flash`,{at:e,size:n*1.5,grown:n*2.1,life:.1+.02*n,strength:1.1});for(let t=0;t<Math.round(5*l+n);t++){let i=n*(1+3.4*A(r+t)),a=(A(r+t*2.7)-.5)*n*1.7;this.puffs.add(`smoke`,{at:e,speed:{x:s*i-c*a,y:n*(.5+1.1*A(r+t*4.1)),z:c*i+s*a},brake:4.2,size:n*.28,grown:n*(.6+.35*A(r+t*6.3)),life:.5+.45*A(r+t*8.9),heat:1.15,strength:.7},t*.008)}for(let t=0;t<Math.round(7*l);t++){let n=5+9*A(r+t*1.9),i=(A(r+t*3.1)-.5)*7;this.puffs.add(`spark`,{at:e,speed:{x:s*n-c*i,y:1+4*A(r+t*7.7),z:c*n+s*i},brake:3,fall:9,size:.1,life:.22+.28*A(r+t*5.9)})}let u=this.gloom?.(e.x,e.z).top??e.y;if(e.y-u<n*2.4+1)for(let t=0;t<Math.round(9*l);t++){let i=(t+A(r+t*1.3))/9/l*Math.PI*2,a=n*(1.6+1.4*A(r+t*2.9));this.puffs.add(`dust`,{at:{x:e.x+Math.cos(i)*n*.25,y:u+.12*n,z:e.z+Math.sin(i)*n*.25},speed:{x:Math.cos(i)*a,y:.25*n,z:Math.sin(i)*a},brake:3.4,size:n*.3,grown:n*.75,life:.55+.4*A(r+t*4.7),strength:.5,floor:u},.03)}}trail(e,t,n,r,i){let a=this.flying.get(e);if(!a){this.flying.set(e,{x:n.x,y:n.y,z:n.z,at:this.clock}),n.phase<.35&&!i&&this.muzzle(n.from,n.to,D[t]??1.1,r*7.3);return}let o=n.x-a.x,s=n.y-a.y,c=n.z-a.z,l=Math.hypot(o,s,c),u=k/Math.max(.35,this.share),d=t===`siege`?2.1:t===`missile`?1.15:.85,f=this.clock-a.at,p=Math.min(16,Math.floor(l/u));for(let e=1;e<=p;e++){let t=e*u/l,i=A(r*3.3+n.phase*91+e);this.puffs.add(`smoke`,{at:{x:a.x+o*t,y:a.y+s*t,z:a.z+c*t},speed:{x:(i-.5)*.7,y:.35,z:(A(i*77)-.5)*.7},brake:1.5,size:.34*d,grown:(.8+.5*i)*d,life:.45+.65*i,heat:.62,strength:.5},(t-1)*f)}if(p){let e=p*u/l;a.x+=o*e,a.y+=s*e,a.z+=c*e,a.at+=f*e}}set(e,t){for(let n of[...e.strikes??[],...e.artillery??[],...e.pitches??[],...e.compacts??[]]){if(this.share>0&&this.own.has(n.kind))continue;if(this.share>0&&d(n.kind)===`blast`){for(let e of n.shells)if(`from`in e){let r=n.kind+n.id+`:`+e.id;this.trail(r,n.kind,t?.get(r)??e,e.id,`bounced`in e&&!!e.bounced||`sunk`in e&&!!e.sunk)}}if(!n.impacts.length)continue;let e=n.kind===`missile`?m.beamSeconds:p.impactLife;for(let t of n.impacts)j(n.kind,t)&&this.add(n.kind+n.id+`:`+t.id,t,Math.min(O[n.kind]??9,t.radius*E),t.phase*e)}for(let t of e.losses??[]){if(t.kind===`hq`||t.kind===`pipe`||t.kind===`belt`||t.kind===`connector`||t.age<.06)continue;let e=h(t.kind);this.add(`loss`+t.id,t,1.6+1.5*(e.x+e.z),t.age-.06)}}update(e,t,n){this.clock+=e,this.share=t?0:[.45,.75,1][n],this.shown=this.film.filter(e=>e.age>=0&&e.age<g.seconds(e.size)).slice(0,g.most);for(let[e,{born:t,...n}]of this.live){let r=this.clock-t;r>=g.seconds(n.size)?this.live.delete(e):this.shown.length<g.most&&this.shown.push({...n,age:r})}if(this.flying.size>60)for(let[e,t]of this.flying)this.clock-t.at>3&&this.flying.delete(e);if(this.seen.size>300)for(let[e,t]of this.seen)this.clock-t>6&&this.seen.delete(e);this.look.show(this.shown,t,n),this.puffs.update(e),this.lamps?.show(this.shown,n===0?0:t?.25:1)}reset(){this.film=[],this.live.clear(),this.seen.clear(),this.flying.clear(),this.puffs.reset(),this.shown=[],this.look.show([],!1,2),this.lamps?.show([],0)}},F=[`bolt`,`droplet`,`shell`,`spark`,`debris`,`ring`,`smoke`,`marker`],I=[`ambient`,`smoke`,`fragment`,`trail`,`muzzle`,`flash`,`glow`,`essential`],L=`
  attribute vec4 launch, flight, axisSize, bodyInk, coreLife;
  attribute vec3 rimInk;
  uniform float clock;
  varying vec2 local;
  varying vec3 rim, body, core;
  varying float phase, alpha;
  void main(){
    float t = max(0., clock - launch.w);
    phase = clamp(t / coreLife.w, 0., 1.);
    vec3 at = launch.xyz + flight.xyz * t;
    at.y -= .5 * flight.w * t*t;
    local = position.xy;
    vec4 center = modelViewMatrix * vec4(at, 1.);
    float size = axisSize.w;
    #ifdef RING
      center += modelViewMatrix * vec4(local.x * size, 0., -local.y * size, 0.);
    #else
      vec2 dir = (modelViewMatrix * vec4(axisSize.xyz,0.)).xy;
      vec2 axis = length(dir) > .0001 ? normalize(dir) : vec2(1.,0.);
      #ifdef SMOKE
        size *= .55 + .6 * phase;
      #endif
      center.xy += mat2(axis,vec2(-axis.y,axis.x)) * local * size;
    #endif
    gl_Position = projectionMatrix * center;
    rim = rimInk;
    body = bodyInk.rgb;
    core = coreLife.rgb;
    alpha = bodyInk.a;
  }`,R=`
  varying vec2 local;
  varying vec3 rim, body, core;
  varying float phase, alpha;
  void main(){
    vec2 p = abs(local);
    #if defined(BOLT)
      float width = .055 + .16 * (.5 + .5 * local.x);
      float d = max(p.x, p.y / width + max(0.,local.x-.73)*2.2);
    #elif defined(SHELL)
      float d = length(vec2(max(p.x-.34,0.),p.y)) / .61;
    #elif defined(SPARK)
      float d = max(p.x,p.y) + min(p.x,p.y)*3.2;
    #elif defined(DEBRIS)
      float d = max(max(p.x,p.y*1.32), (p.x+p.y)*.72);
    #elif defined(RING)
      float d = abs(length(p)-.92) / .08;
    #elif defined(MARKER)
      float d = p.x+p.y;
    #else
      float d = length(p);
    #endif
    float aa = clamp(.55 * fwidth(d),.015,.35);
    float edge = 1. - smoothstep(1.-aa,1.+aa,d);
    if (edge < .01) discard;
    vec3 ink = mix(body,rim,smoothstep(.65-aa,.77+aa,d));
    #if defined(BOLT)
      ink = mix(core,ink,smoothstep(.38-aa,.48+aa,d));
    #else
      ink = mix(core,ink,smoothstep(.19-aa,.34+aa,d));
    #endif
    #ifdef SMOKE
      ink = body;
      edge *= 1. - smoothstep(.3,1.,d);
    #endif
    #if defined(BOLT) || defined(SHELL) || defined(DROPLET)
      if (edge < .5) discard;
      gl_FragColor = vec4(ink * alpha,1.);
    #else
      gl_FragColor = vec4(ink,alpha * edge * (1.-smoothstep(.34,1.,phase)));
    #endif
    #include <colorspace_fragment>
  }`,z=23,B={x:0,y:0,z:0},V=new n;function H(e){let t=e===`bolt`||e===`droplet`||e===`shell`;return new u({vertexShader:L,fragmentShader:R,defines:{[e.toUpperCase()]:1},uniforms:{clock:{value:0}},transparent:!t,depthWrite:t,toneMapped:!1})}var U=class{mesh;data;clock;capacity;constructor(n,a,o,l=H(a)){this.capacity=o;let u=new r;u.setIndex([0,1,2,0,2,3]),u.setAttribute(`position`,new t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));let d=this.data=new s(new Float32Array(o*z),z).setUsage(e);for(let[e,t]of[`launch`,`flight`,`axisSize`,`bodyInk`,`coreLife`,`rimInk`].entries())u.setAttribute(t,new c(d,e===5?3:4,e*4));this.clock=l.uniforms.clock,this.mesh=new i(u,l),this.mesh.name=`effect-`+a,this.mesh.frustumCulled=!1,this.mesh.renderOrder=a===`smoke`?2:4,n.add(this.mesh),this.count(0)}setTime(e){this.clock.value=e}count(e){this.mesh.geometry.instanceCount=e,this.mesh.visible=e>0,e||this.data.clearUpdateRanges()}write(e,t,n){let{at:r,velocity:i=B,direction:a=i,size:o,gravity:s=0,family:c=`energy`,primitive:l}=t,{body:u,core:d,rim:p}=f[c],m=l===`smoke`,h=t.color??(m?7042176:u),g=e*z,_=this.data.array;_.set([r.x,r.y,r.z,n,i.x,i.y,i.z,s,a.x,a.y,a.z,o],g),V.setHex(h).toArray(_,g+12),_[g+15]=t.opacity??(m?.23:1),V.setHex(d).toArray(_,g+16),_[g+19]=t.life,t.color===void 0?V.setHex(p):V.setHex(h).multiplyScalar(.32),V.toArray(_,g+20),this.dirty(e)}swap(e,t){this.data.array.copyWithin(e*z,t*z,(t+1)*z),this.dirty(e)}dirty(e){this.data.addUpdateRange(e*z,z),this.data.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},W={low:{particles:500,smoke:24,explosions:3,draws:10},medium:{particles:1200,smoke:48,explosions:6,draws:20},high:{particles:2500,smoke:96,explosions:10,draws:35}},G=e=>e.detail??(e.importance===4?`ambient`:e.primitive===`smoke`?`smoke`:e.primitive===`debris`?`fragment`:`essential`),K=class{parent;rounds;unitShots;batches=new Map;poses=new Map;hits=new Map;blasts=[];ranks=Array.from({length:I.length*5},()=>new Set);time=0;count=0;quality=`high`;calm=!1;distant=!1;materials=new Map;material(e){let t=this.materials.get(e);return t||this.materials.set(e,t=H(e)),t}constructor(e){this.parent=e}warmPieces(e){for(let t of F)new U(e,t,1,this.material(t))}get budget(){return W[this.quality]}get particles(){return this.count}get smoke(){return this.batches.get(`smoke`)?.live.length??0}get draws(){let e=0;for(let t of this.batches.values())t.live.length&&e++;return e}get lighter(){return this.quality===`low`}configure(e,t=this.calm,n=this.distant){if(e!==this.quality||t!==this.calm||n!==this.distant){this.quality=e,this.calm=t,this.distant=n;for(let e of this.batches.values())for(let t=e.live.length-1;t>=0;--t){let n=e.live[t];this.allows(I[Math.floor(n.rank/5)],n.importance)||this.remove(n)}for(;this.smoke>this.budget.smoke&&this.evict(1/0,this.batches.get(`smoke`)););for(;this.count>this.budget.particles&&this.evict(1/0););}}allows(e,t){return t<=1||e===`essential`||!(this.calm&&e!==`glow`||this.distant&&(e===`fragment`||e===`trail`)||this.lighter&&(e===`ambient`||t>=3&&(e===`smoke`||e===`fragment`||e===`trail`)))}beginFrame(){this.blasts.length=0}fullExplosion(e){if(this.calm||this.blasts.length>=this.budget.explosions)return!1;for(let t of this.blasts)if((t.x-e.x)**2+(t.z-e.z)**2<(t.radius+e.radius)**2)return!1;return this.blasts.push(e),!0}hit(e){return(this.hits.get(e)??0)>this.time+1e-9?!1:(this.hits.set(e,this.time+.05),!0)}emit(e){return this.add(e)}pose(e,t){return this.add(t,e)}hide(e){let t=this.poses.get(e);t&&this.remove(t)}add(e,t){let{primitive:n,importance:r,at:i,age:a=0,life:o,size:s}=e,c=G(e),l=t===void 0?void 0:this.poses.get(t);if(!(s>0&&o>a&&a>=0)||!Number.isFinite(i.x+i.y+i.z+o+s)||!this.allows(c,r))return l&&this.remove(l),!1;let u=this.batches.get(n);u||(u={pool:new U(this.parent,n,W.high.particles,this.material(n)),live:[]},u.pool.setTime(this.time),this.batches.set(n,u));let d=I.indexOf(c)*5+4-r,f=this.time-a;if(l&&l.batch===u&&l.rank===d)return l.end=f+o,u.pool.write(l.index,e,f),!0;if(l&&this.remove(l),r>1&&(n===`smoke`&&this.smoke>=this.budget.smoke&&!this.evict(d,u)||this.count>=this.budget.particles&&!this.evict(d))||u.live.length>=u.pool.capacity&&!this.evict(d,u))return!1;let p={batch:u,index:u.live.length,end:f+o,rank:d,importance:r,key:t};return u.live.push(p),this.count++,this.ranks[d].add(p),t!==void 0&&this.poses.set(t,p),u.pool.write(p.index,e,f),u.pool.count(u.live.length),!0}evict(e,t){for(let n=0;n<Math.min(this.ranks.length,e);n++)for(let e of this.ranks[n])if(!(e.importance<=1||t&&e.batch!==t))return this.remove(e),!0;return!1}remove(e){let{batch:t,index:n,rank:r,key:i}=e;this.ranks[r].delete(e),i!==void 0&&this.poses.delete(i);let a=t.live.pop();a!==e&&(t.pool.swap(n,a.index),t.live[n]=a,a.index=n),this.count--,t.pool.count(t.live.length)}update(e){if(e>0){this.time+=e;for(let[e,t]of this.hits)t<=this.time+1e-9&&this.hits.delete(e);for(let{pool:e,live:t}of this.batches.values()){e.setTime(this.time);for(let e=t.length-1;e>=0;--e)t[e].end<=this.time&&this.remove(t[e])}}}clear(){this.count=this.time=this.blasts.length=0,this.poses.clear(),this.hits.clear();for(let e of this.ranks)e.clear();for(let{pool:e,live:t}of this.batches.values())t.length=0,e.setTime(0),e.count(0)}dispose(){this.clear();for(let{pool:e}of this.batches.values())e.dispose();this.batches.clear();for(let e of this.materials.values())e.dispose();this.materials.clear()}};export{j as i,P as n,M as r,K as t};