//# allFunctionsCalledOnLoad
function e(e,t,n,r,i){if(typeof e.getContext!=`function`)return null;let a={alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`},o=e.getContext(`webgl2`,a)??e.getContext(`webgl`,a);if(!o)return null;let s=o.createProgram(),c=[[o.VERTEX_SHADER,n],[o.FRAGMENT_SHADER,r]].map(([e,t])=>{let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),o.attachShader(s,n),n});o.linkProgram(s);let l=o.getExtension(`KHR_parallel_shader_compile`),u,d=!1;return{gl:o,get broken(){return d},ready(){if(d||o.isContextLost())return null;if(u)return u;if(l&&!o.getProgramParameter(s,l.COMPLETION_STATUS_KHR))return null;if(!o.getProgramParameter(s,o.LINK_STATUS))return d=!0,console.warn(`${t} falls back to its flat look:`,[o.getProgramInfoLog(s),...c.map(e=>o.getShaderInfoLog(e))].filter(Boolean).join(`
`)),null;o.useProgram(s),o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW);let e=o.getAttribLocation(s,`aPos`);return o.enableVertexAttribArray(e),o.vertexAttribPointer(e,2,o.FLOAT,!1,0,0),u=Object.fromEntries(Object.entries(i).map(([e,t])=>[e,o.getUniformLocation(s,t)]))}}}function t(t){let n=e(t,`Threat bar goo`,`
attribute vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`,`
precision highp float;
uniform vec2 uRes;
uniform float uScale;
uniform vec3 uArc; // center and radius in CSS pixels, zero radius for legacy bar
uniform vec4 uChan;      // channel rect in CSS px inside the canvas: x0, y0, x1, y1
uniform float uTime, uFill, uHeat, uRage, uSurge;
uniform vec3 uSplash;    // x in CSS px, age in s, strength
uniform float uReach;    // CSS px x of the next diamond, or -1

float h1(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
vec2 h2(vec2 p){ float n = h1(p); return vec2(n, h1(p + n*17.13 + 3.1)); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for(int i = 0; i < 4; i++){ s += a*vnoise(p); p = p*2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}

float smax(float a, float b, float k){ float h = max(k - abs(a - b), 0.0)/k; return max(a, b) + h*h*k*0.25; }

float fillX(){ return uChan.x + uFill*(uChan.z - uChan.x) - (uFill > 0.001 ? 0.0 : 40.0); }

// The goo's outline, > 0 inside (CSS px, roughly). A rounded nose, two
// pseudopods that feel ahead (longer when fed or near the next diamond) and
// droplets that pinch off the front and are swallowed again.
float body(vec2 p){
  float cy0 = uChan.y, ch = uChan.w - uChan.y, t = uTime;
  float ym = clamp((p.y - cy0)/ch, 0.0, 1.0)*2.0 - 1.0;
  float fx = fillX();
  float reach = uReach > 0.0 ? smoothstep(42.0, 4.0, uReach - fx) : 0.0;
  float x = fx - 5.0*(1.0 - sqrt(max(0.0, 1.0 - ym*ym)))
    + 0.9*sin(ym*3.0 + t*2.1) + 0.5*sin(ym*7.3 - t*3.4) + 2.2*uSurge*sin(t*14.0 + ym*2.5);
  for(int i = 0; i < 2; i++){
    float fi = float(i);
    float yc = 0.38*sin(t*(0.31 + 0.13*fi) + fi*2.4);
    float len = (1.0 + 3.2*(0.5 + 0.5*sin(t*(0.9 + 0.4*fi) + fi*1.7)))*(1.0 - 0.45*fi)*(1.0 + 1.3*reach) + 5.0*uSurge;
    float w = 0.48 - 0.12*fi - 0.08*reach;
    x += len*exp(-(ym - yc)*(ym - yc)/(w*w));
  }
  float d = x - p.x;
  for(int i = 0; i < 3; i++){
    float fi = float(i), P = 2.7 + 0.9*fi, ph = t/P + fi*0.37, k = floor(ph);
    ph = fract(ph);
    float reachOut = sin(3.14159*ph);
    vec2 c = vec2(fx + 1.5 + (5.5 + 5.0*reach)*reachOut, cy0 + ch*(0.28 + 0.44*h1(vec2(fi, k))));
    float r = (0.7 + 1.5*sqrt(reachOut))*(0.75 + 0.45*h1(vec2(k, fi + 3.0)));
    d = smax(d, r - length(p - c), 3.5);
  }
  return d;
}

vec4 over(vec4 top, vec4 under){ return top + under*(1.0 - top.a); }

void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y)/uScale;
  if(uArc.z>0.0){
    vec2 d=px-uArc.xy;
    float a=atan(-d.y,-d.x);
    if(a<0.0&&d.x>0.0)a+=6.2831853;
    float r=length(d);
    if(a<-.20||a>3.341593||abs(r-uArc.z)>36.0){gl_FragColor=vec4(0.0);return;}
    px=vec2(mix(uChan.x,uChan.z,a/3.14159265), (uChan.y+uChan.w)*.5+uArc.z-r);
  }
  float aa = 0.9/uScale, t = uTime;
  float cx0 = uChan.x, cy0 = uChan.y, cx1 = uChan.z, cy1 = uChan.w;
  float cw = cx1 - cx0, ch = cy1 - cy0;
  float yn = clamp((px.y - cy0)/ch, 0.0, 1.0), ym = yn*2.0 - 1.0;
  float rage = uRage;

  // ---- the channel: off-white porcelain, then the goo up to its front ----
  float fx = fillX();
  float d = body(px);
  float inside = smoothstep(-aa, aa, d);

  vec3 empty = mix(vec3(0.89, 0.875, 0.84), vec3(0.985, 0.978, 0.955), smoothstep(0.0, 0.6, yn));
  empty *= 1.0 - 0.3*exp(-(px.y - cy0)/2.4);              // the slot's top lip shades it
  empty *= 1.0 - 0.08*exp(-(cy1 - px.y)/1.4);
  float shade = body(px - vec2(2.6, 1.9));                 // light from the top left
  empty *= 1.0 - 0.34*smoothstep(-3.5, 1.0, shade);
  empty = mix(empty, vec3(0.76, 0.75, 0.75), 0.3*exp(min(d, 0.0)/5.0)*(1.0 - inside)); // wet edge

  // A lumpy surface of metaballs that drift toward the front and churn.
  float cs = ch*0.95;
  vec2 gq = vec2((px.x - t*(5.0 + 9.0*rage))/cs, (px.y - cy0)/cs);
  vec2 qi = floor(gq), qf = fract(gq);
  float field = 0.0; vec2 grad = vec2(0.0);
  float churn = t*(0.5 + 0.8*rage);
  for(int j = -1; j <= 1; j++) for(int i = -1; i <= 1; i++){
    vec2 g = vec2(float(i), float(j)), o = h2(qi + g);
    vec2 c = g + 0.5 + 0.36*sin(churn + 6.2831*o);
    float r = 0.34 + 0.16*o.y;
    vec2 v = qf - c;
    float e = exp(-dot(v, v)/(r*r));
    field += e; grad += -2.0*v/(r*r)*e;
  }
  // Fed goo: a hump runs from the left end into the front.
  float env = sin(3.14159*uSurge), xs = mix(fx, cx0, uSurge);
  float hump = env*exp(-pow((px.x - xs)/11.0, 2.0));
  field += 0.5*hump; grad.x += 0.5*hump*(-2.0*(px.x - xs)/121.0)*cs;

  float lead = max(d, 0.0);
  // A glossy tube of goo: the slot's curve, the lumps, a rounded rim at the nose.
  float A = 0.22;
  vec3 N = normalize(vec3(-grad.x*A + 2.2*exp(-lead/1.8), -grad.y*A + ym*1.15, 1.0));
  vec3 L = normalize(vec3(-0.35, -0.8, 0.5)), H = normalize(L + vec3(0.0, 0.0, 1.0));
  float diff = max(dot(N, L), 0.0), nh = max(dot(N, H), 0.0);
  vec3 R = vec3(0.0, 0.0, -1.0) + 2.0*N.z*N;
  float up = -R.y;
  vec3 env3 = mix(vec3(0.5, 0.49, 0.47), vec3(1.0, 0.99, 0.96), smoothstep(0.1, 0.6, up));
  env3 = mix(vec3(0.42, 0.41, 0.39), env3, smoothstep(-0.75, 0.0, up)); // the porcelain floor bounces too
  env3 *= mix(0.35, 1.0, smoothstep(-0.6, -0.15, up) + smoothstep(-0.05, 0.25, up));
  float fres = 0.04 + 0.96*pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float win = smoothstep(0.84, 0.97, dot(R, normalize(vec3(-0.2, -0.72, 0.66))));
  float occ = mix(0.5, 1.0, smoothstep(0.05, 0.75, field));
  vec3 goo = vec3(0.02, 0.022, 0.034)*(0.4 + 0.8*diff)*occ
    + env3*fres*0.7
    + vec3(0.42, 0.5, 0.74)*pow(nh, 10.0)*0.28*occ
    + vec3(1.0, 0.99, 0.97)*win*0.8
    + vec3(1.0)*pow(nh, 140.0)*1.2;

  // Heat glows up from inside once the bar is past its first stretch:
  // molten creases under the glossy skin, hottest toward the front.
  float toFront = smoothstep(cx0 - 10.0, fx, px.x);
  float hot = smoothstep(0.18, 0.95, uHeat);
  float heat = hot*mix(0.12, 1.0, toFront*toFront)*(1.0 + 0.6*rage);
  float breathe = 0.78 + 0.22*sin(t*2.2 - px.x*0.05) + rage*0.25*sin(t*7.0 + gq.x*2.0);
  float crease = smoothstep(0.36, 0.02, field);
  vec3 ember = mix(vec3(0.75, 0.12, 0.03), vec3(1.0, 0.5, 0.1), crease);
  ember = mix(ember, vec3(1.0, 0.86, 0.5), rage*crease*crease);
  float skin = 1.0 - 0.75*fres;
  goo += ember*crease*heat*breathe*1.25*skin;
  goo += vec3(1.0, 0.4, 0.08)*exp(-lead/4.0)*heat*0.6*breathe;
  // Fed goo: the hump glows as it runs into the front.
  goo += vec3(1.0, 0.5, 0.14)*hump*(1.0 + 1.4*crease)*skin;

  // Bubbles swell inside the goo and pop.
  for(int i = 0; i < 3; i++){
    float fi = float(i), P = 2.6 + fi*0.53;
    float ph = t/P + h1(vec2(fi, 3.1)), k = floor(ph); ph = fract(ph);
    float span = fx - cx0 - 14.0;
    vec2 b = vec2(cx0 + 6.0 + h1(vec2(fi, k))*max(0.0, span), cy0 + ch*(0.3 + 0.45*h1(vec2(k, fi))));
    float br = 0.6 + 1.7*ph, on = step(0.0, span)*smoothstep(1.0, 0.88, ph);
    float bd = length(px - b) - br;
    goo = mix(goo, vec3(0.06, 0.06, 0.08), on*smoothstep(aa, -aa, bd)*0.5);
    goo += vec3(0.75, 0.78, 0.86)*on*0.18*smoothstep(0.7, 0.0, abs(bd));
    goo += vec3(1.0)*on*0.6*smoothstep(0.7, 0.0, length(px - b + vec2(br*0.35, br*0.4)));
  }

  // A threshold breaking sends a hot ring both ways through the goo.
  float sa = uSplash.y;
  if(sa < 1.6){
    float ring = exp(-pow((abs(px.x - uSplash.x) - sa*80.0)/6.0, 2.0))*exp(-sa*1.8)*uSplash.z;
    goo += vec3(1.0, 0.55, 0.18)*ring*(0.7 + crease*2.0)*skin;
    goo += vec3(1.0, 0.45, 0.1)*crease*exp(-sa*3.5)*uSplash.z*0.9;
  }

  vec3 c = mix(empty, goo, inside);
  c *= mix(0.62, 1.0, smoothstep(0.0, 3.0, px.y - cy0))*mix(0.82, 1.0, smoothstep(0.0, 2.0, cy1 - px.y));

  vec2 cc = vec2(cx0 + cx1, cy0 + cy1)*0.5, hs = vec2(cw, ch)*0.5;
  float rr = ch*0.5;
  vec2 q = abs(px - cc) - hs + rr;
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rr;
  float chan = smoothstep(aa, -aa, sd);
  float rim = smoothstep(aa, -aa, sd - 1.7)*(1.0 - chan);
  vec4 col = vec4(c, 1.0)*chan + vec4(vec3(0.07, 0.075, 0.1), 1.0)*rim;

  // ---- embers and droplets fly over everything ----
  float ex = max(0.0, fx - cx0);
  for(int i = 0; i < 14; i++){
    float fi = float(i);
    if(fi >= max(0.0, uHeat - 0.3)*8.0 + rage*8.0) break;
    float P = 1.6 + h1(vec2(fi, 7.7))*1.4;
    float ph = t/P + h1(vec2(fi, 1.3)), k = floor(ph); ph = fract(ph);
    float x0 = cx0 + 4.0 + h1(vec2(fi, k + 0.5))*max(0.0, ex - 8.0);
    vec2 p = vec2(x0 + 4.0*sin(ph*6.0 + fi), cy0 + 2.0 - ph*(cy0 + 6.0 - 4.0));
    float r = (1.1 - 0.6*ph)*(1.0 + 0.4*rage);
    float g = smoothstep(r + 1.6, 0.0, length(px - p))*(1.0 - ph)*step(4.0, ex);
    vec3 ec = mix(vec3(1.0, 0.45, 0.1), vec3(1.0, 0.9, 0.55), smoothstep(r, 0.0, length(px - p)));
    col = over(vec4(ec*g, g), col);
  }
  if(sa < 1.0){
    for(int i = 0; i < 10; i++){
      float fi = float(i);
      vec2 vel = vec2((h1(vec2(fi, 2.0)) - 0.5)*150.0, -80.0 - h1(vec2(fi, 5.0))*70.0);
      vec2 p = vec2(uSplash.x + (h1(vec2(fi, 4.0)) - 0.5)*8.0, cy0 + 3.0) + vel*sa + vec2(0.0, 0.5*280.0*sa*sa);
      float r = mix(3.0, 1.1, sa)*(0.6 + 0.6*h1(vec2(fi, 9.0)));
      float dd = length(px - p) - r;
      float a = smoothstep(aa, -aa, dd)*uSplash.z*smoothstep(1.0, 0.7, sa);
      vec3 dc = mix(vec3(0.05, 0.045, 0.06), vec3(1.0, 0.55, 0.2), smoothstep(-r*0.5, 0.0, dd)*0.8);
      dc += vec3(1.0)*smoothstep(0.6, 0.0, length(px - p + vec2(r*0.35)))*0.7;
      col = over(vec4(dc*a, a), col);
    }
  }
  gl_FragColor = col;
}`,{res:`uRes`,scale:`uScale`,chan:`uChan`,arc:`uArc`,time:`uTime`,fill:`uFill`,heat:`uHeat`,rage:`uRage`,surge:`uSurge`,splash:`uSplash`,reach:`uReach`});return n&&{ready:n.ready,get broken(){return n.broken},draw(e,r,i){let{gl:a}=n,o=n.ready();if(!o)return;let s=Math.max(1,Math.round(r.width*i)),c=Math.max(1,Math.round(r.height*i));(t.width!==s||t.height!==c)&&(t.width=s,t.height=c),a.viewport(0,0,s,c),a.uniform2f(o.res,s,c),a.uniform1f(o.scale,s/r.width),a.uniform4f(o.chan,...r.chan),a.uniform3f(o.arc,...r.arc??[0,0,0]),a.uniform1f(o.time,e.time),a.uniform1f(o.fill,e.fill),a.uniform1f(o.heat,e.heat),a.uniform1f(o.rage,e.rage),a.uniform1f(o.surge,e.surge),a.uniform1f(o.reach,e.reach<0?-1:r.chan[0]+e.reach*(r.chan[2]-r.chan[0])),a.uniform3f(o.splash,r.chan[0]+e.splash[0]*(r.chan[2]-r.chan[0]),e.splash[1],e.splash[2]),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.drawArrays(a.TRIANGLES,0,3)}}}function n(t){let n=new Float32Array(9),r=e(t,`Threat bar fire`,`
attribute vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`,`
precision highp float;
uniform vec2 uRes;
uniform float uScale;
uniform vec3 uArc;
uniform vec3 uBulb;      // timer: cx, cy, r (CSS px inside the canvas)
uniform vec4 uTube;      // tube: x0, y0, x1, y1
uniform vec3 uMark[3];   // diamonds: cx, cy, half diagonal
uniform float uTime, uRage, uIgnite;

float h1(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for(int i = 0; i < 4; i++){ s += a*vnoise(p); p = p*2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.0)/k; return min(a, b) - h*h*k*0.25; }

// The bar's outline, < 0 inside. The joins are softened so the flames flow
// from the timer into the tube and around each diamond.
float bar(vec2 p){
  float d = length(p - uBulb.xy) - uBulb.z;
  vec2 c = (uTube.xy + uTube.zw)*0.5, hs = (uTube.zw - uTube.xy)*0.5;
  vec2 q = abs(p - c) - hs + 6.0;
  d = smin(d, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 6.0, 10.0);
  for(int i = 0; i < 3; i++){
    vec2 m = abs(p - uMark[i].xy);
    d = smin(d, (m.x + m.y - uMark[i].z)*0.7071, 5.0);
  }
  return d;
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y)/uScale;
  vec2 real = p;
  if(uArc.z>0.0){
    vec2 d=p-uArc.xy;
    float a=atan(-d.y,-d.x);
    if(a<0.0&&d.x>0.0)a+=6.2831853;
    if(a<-.30||a>3.441593||abs(length(d)-uArc.z)>42.0){gl_FragColor=vec4(0.0);return;}
    p=vec2(mix(uTube.x,uTube.z,a/3.14159265), (uTube.y+uTube.w)*.5+uArc.z-length(d));
  }
  float aa = 1.0/uScale, t = uTime;
  float flare = uIgnite < 1.6 ? exp(-uIgnite*2.0) : 0.0;

  // Tongues: columns that sway and curl as they rise, sharper at the tips,
  // with rising noise on top and a taller plume over the end diamond.
  float sway = 3.0*sin(p.y*0.16 + t*3.1) + 2.0*sin(p.y*0.31 - t*4.7);
  float x = p.x + sway;
  float n = fbm(vec2(x*0.07, p.y*0.06 + t*2.4));
  float column = 0.5 + 0.5*sin(x*0.21 + 2.6*n - t*1.3);
  float plume = exp(-pow((x - uMark[2].x)/14.0, 2.0));
  float lift = (6.0 + 15.0*column*column*(0.55 + 0.9*n) + 10.0*plume*(0.7 + 0.6*n))*(1.0 + 0.6*flare);

  // The fire is the bar's outline smeared upward by the tongues, plus a thin
  // rim that licks the sides and the bottom. Depth into it is in CSS px.
  float depth = -min(bar(p + vec2(0.0, lift)), bar(p) - (3.0 + 5.0*n));
  depth -= max(0.0, 9.0 - p.y)*1.6;              // tips stay inside the canvas

  // The first enrage sweeps from the timer to the end diamond.
  float sweep = mix(uBulb.x - uBulb.z - 20.0, uMark[2].x + 60.0, clamp(uIgnite/0.7, 0.0, 1.0));
  depth -= smoothstep(sweep - 24.0, sweep + 6.0, p.x)*40.0 + (1.0 - uRage)*30.0;

  // Five crisp bands, crimson at the edge to a cream core against the bar.
  // The inner edges wobble on their own so the bands don't just trace the outline.
  float inner = depth + 2.6*(vnoise(vec2(p.x*0.12, p.y*0.12 + t*4.2)) - 0.5);
  float w = 0.75*aa;
  float a = smoothstep(-w, w, depth);
  vec3 col = vec3(0.47, 0.06, 0.04);
  col = mix(col, vec3(0.86, 0.17, 0.05), smoothstep(2.0 - w, 2.0 + w, inner));
  col = mix(col, vec3(1.0, 0.42, 0.07), smoothstep(4.8 - w, 4.8 + w, inner));
  col = mix(col, vec3(1.0, 0.68, 0.17), smoothstep(8.6 - w, 8.6 + w, inner));
  col = mix(col, vec3(1.0, 0.94, 0.70), smoothstep(13.5 - w, 13.5 + w, inner));

  // A soft glow around it all, breathing with the flames.
  float away = max(-depth, 0.0);
  float glow = (0.45*exp(-away/6.0) + 0.25*exp(-away/15.0))*(0.88 + 0.12*sin(t*8.0 + p.x*0.05))*(1.0 + 0.6*flare);
  glow *= clamp(uRage*1.4, 0.0, 1.0)*smoothstep(sweep + 20.0, sweep - 30.0, p.x);
  // Fade out before the canvas edges, so its box never shows.
  vec2 size = uRes/uScale, edge = min(real, size - real);
  glow *= smoothstep(0.0, 16.0, min(edge.x, edge.y));
  vec3 gc = vec3(1.0, 0.36, 0.08)*glow;
  gl_FragColor = vec4(col*a + gc*(1.0 - a), a + glow*(1.0 - a));
}`,{res:`uRes`,scale:`uScale`,arc:`uArc`,bulb:`uBulb`,tube:`uTube`,marks:`uMark`,time:`uTime`,rage:`uRage`,ignite:`uIgnite`});return r&&{ready:r.ready,get broken(){return r.broken},draw(e,i,a){let{gl:o}=r,s=r.ready();if(!s)return;let c=Math.max(1,Math.round(i.width*a)),l=Math.max(1,Math.round(i.height*a));(t.width!==c||t.height!==l)&&(t.width=c,t.height=l),o.viewport(0,0,c,l),o.uniform2f(s.res,c,l),o.uniform1f(s.scale,c/i.width),o.uniform3f(s.bulb,...i.bulb),o.uniform3f(s.arc,...i.arc??[0,0,0]),o.uniform4f(s.tube,...i.tube),n.fill(-1e4),i.marks.slice(0,3).forEach((e,t)=>n.set(e,t*3)),o.uniform3fv(s.marks,n),o.uniform1f(s.time,e.time),o.uniform1f(s.rage,e.rage),o.uniform1f(s.ignite,e.ignite),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.drawArrays(o.TRIANGLES,0,3)}}}export{t as n,n as t};