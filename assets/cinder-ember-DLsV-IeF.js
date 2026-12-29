//# allFunctionsCalledOnLoad
import{d as e}from"./goo-look-BdFvHigt.js";var t=`
#ifndef GOO_EMBER
#define GOO_EMBER
  vec3 gooEmber(float h){
    vec3 c=${e?`vec3(.21,.008,.034)`:`vec3(.21,.012,.004)`}*smoothstep(.0,.20,h);
    c=mix(c,${e?`vec3(.63,.038,.040)`:`vec3(.62,.045,.003)`},smoothstep(.15,.38,h));
    c=mix(c,vec3(1.10,.25,.004),smoothstep(.34,.60,h));
    c=mix(c,vec3(1.40,.62,.016),smoothstep(.57,.80,h));
    return mix(c,vec3(1.52,1.03,.015),smoothstep(.79,.97,h));
  }
  // The same for the eyes of creatures, whose heat runs from .24 to 1.10.
  vec3 gooEmberColor(float heat){return gooEmber(.22+.78*clamp((heat-.24)/.86,0.,1.));}
#endif
`;export{t};