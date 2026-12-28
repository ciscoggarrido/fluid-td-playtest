//# allFunctionsCalledOnLoad
var e=e=>`
  float ${e}(vec2 p) { vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973)); v += dot(v, v.yzx + 33.33); return fract((v.x + v.y) * v.z); }
`,t=e=>`
  float ${e}(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`,n=e=>`
  float ${e}(vec2 p) { vec3 v = fract(p.xyx * .1031); v += dot(v, v.yzx + 33.33); return fract((v.x + v.y) * v.z); }
`,r=(e,t)=>`
  float ${e}(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(${t}(i), ${t}(i + vec2(1., 0.)), f.x), mix(${t}(i + vec2(0., 1.)), ${t}(i + 1.), f.x), f.y);
  }
`;export{r as i,n,t as r,e as t};