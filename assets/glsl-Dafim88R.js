//# allFunctionsCalledOnLoad
var e=.5,t=new URLSearchParams(typeof location<`u`?location.search:``),n=t.get(`basefloor`),r=typeof location<`u`&&n!==`0`,i=Number(t.get(`floorage`))||0,a=r&&t.get(`ruins`)!==`0`,o=n===`military`||n===`natural`||n===`civic`?n:void 0,s=t.get(`biome`)===`desert`?`desert`:t.get(`biome`)===`snow`?`snow`:`meadow`,c={floorColour:{value:null},floorPages:{value:new Uint32Array(256)},floorGrass:{value:null},floorGarden:{value:0}};function l(e){r&&Object.assign(e.uniforms,c)}var u={head:r?`
  uniform mediump sampler2DArray floorColour; uniform uvec4 floorPages[64]; float floorLaid=0.;
  vec4 floorPaint(vec2 at,vec2 alongX,vec2 alongY){
    ivec2 page=clamp(ivec2(floor(at/16.)),ivec2(0),ivec2(31));
    int n=page.y*32+page.x;
    uint layer=(floorPages[n>>4][(n>>2)&3]>>uint(8*(n&3)))&255u;
    vec2 inPage=(at-vec2(page)*16.+${e.toFixed(2)})/${(16+2*e).toFixed(1)};
    vec4 paint=textureGrad(floorColour,vec3(inPage,float(max(layer,1u)-1u)),alongX/${(16+2*e).toFixed(1)},alongY/${(16+2*e).toFixed(1)});
    return layer==0u?vec4(0.):paint;
  }
`:``,shade:r?`grassShade*=1.-floorLaid;`:``,paint:t=>r?`
    {
      // Drawn larger than it is a picture goes soft. So its edges get a grain of their own, and what differs from its surroundings
      // differs a little more; from further off neither.
      vec2 floorX=dFdx(here.xz),floorY=dFdy(here.xz);
      float floorPer=float(textureSize(floorColour,0).x)/${(16+2*e).toFixed(1)},floorClose=1.-smoothstep(.45,1.4,(abs(floorX.x)+abs(floorY.x))*floorPer);
      vec4 laid=floorPaint(here.xz+floorClose*1.44/floorPer*(${t?`fsSpeck.ab`:`fsGrain.ab`}-.5),floorX,floorY),wide=floorPaint(here.xz,3.*floorX,3.*floorY);
      laid=clamp(laid+.6*floorClose*(laid-wide),0.,1.);
      laid.a*=step(fsKind,.5);
      floorLaid=laid.a;
      ${t?`diffuseColor.rgb=mix(diffuseColor.rgb,laid.rgb*(1.+.20*(fsGrain.b-.5)+.20*(fsRough.b-.5)+.34*(fsSpeck.a-.5)+.22*(fsGrain.a-.5)),laid.a);
      fsBump=mix(fsBump,.0032*fsSpeck.a+.0026*fsRough.b,laid.a);
      roughnessFactor=mix(roughnessFactor,.86,laid.a);`:`diffuseColor.rgb=mix(diffuseColor.rgb,laid.rgb*(1.+.18*(fsGrain.b-.5)+.24*(fsGrain.a-.5)),laid.a);
      paintedTurf*=1.-laid.a;`}
    }
`:``},d=r?`
  uniform sampler2D floorGrass; uniform float floorGarden;
  float floorLeft(vec2 at){return 1.-textureLod(floorGrass,at,0.).r;}
  float floorLength(vec2 at){vec2 v=textureLod(floorGrass,at,0.).gb;return 1.-v.x+.5*v.y;}
  // A garden is a deeper green than the meadow, and mown grass a paler one.
  vec3 floorTint(vec2 at){
    // What comes up in a ruin is darker: only there grass is said to be shorter and longer at once.
    vec2 own=textureLod(floorGrass,at,0.).gb,v=own*floorGarden;
    float wild=smoothstep(.05,.3,min(own.x,own.y));
    return mix(mix(vec3(1.),vec3(1.20,1.10,.78),min(1.,1.7*v.x))*mix(vec3(1.),vec3(.62,.86,.78),min(1.,2.*v.y)),vec3(.66,.80,.62),wild);
  }
`:`
  float floorLeft(vec2 at){return 1.;}
  float floorLength(vec2 at){return 1.;}
`,f={redraw:0},p=r?`furBed=texelFetch(furBlooms,ivec2(fi),0).r;fo*=furBed>.5&&furBed<.95?.5+.4*furHash(fi,23u).x:1.;`:``,m=r?`furBed`:`texelFetch(furBlooms,ivec2(fi),0).r`,h=r?`
  float furBed=1.;
  vec3 floorPetal(vec2 square,vec4 own,float r){
    if(furBed>.95)return furPetal(square,own,r);
    vec3 petal=furBed<.65?vec3(.95,.93,.86):furBed<.75?vec3(.92,.48,.62):furBed<.85?vec3(.50,.36,.86):vec3(.96,.76,.26);
    return mix(petal,vec3(.96,.80,.30),step(r,.26))*(.88+.2*r)*(.92+.16*own.z);
  }
`:``,g=e=>r?`
  float bed=textureLod(floorGrass,(square+.5)*furFlower.z/${e},0.).a;
  if(blooms.r<.5&&furHash(square,19u).x<bed){
    vec2 p=square*furFlower.z*.16;
    float hue=.65*furBloomNoise(p+31.)+.35*furBloomNoise(p*2.7+7.)+.16*(furHash(square,19u).y-.5);
    blooms.r=hue<.45?.6:hue<.56?.7:hue<.93?.8:.9;
  }
`:``;export{f as a,d as c,h as d,a as f,e as h,p as i,i as l,l as m,c as n,s as o,o as p,m as r,g as s,r as t,u};