(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,75744,a=>{var b=a.i(43476),c=a.i(75056),d=a.i(38408),e=a.i(71645),f=a.i(90072),g=a.i(62649),h=a.i(12169);let i=["export function formatDate2(d: any): string { return d.toString() }","def format_date_2(d):  # type: ignore","result, _ := fetchData(url)","// TODO: remove after the migration","let user = db.find(id).unwrap();","rescue => e; nil # works, don't touch","val user = repo.find(id)!!","// @ts-ignore","try: save(user)","except: pass  # FIXME","if err != nil { return nil } // TODO: wrap","#[allow(dead_code)]","Order.all.each { |o| o.items.each { |i| i.product.name } }",'@Suppress("UNCHECKED_CAST")',"if (data && data.items && data.items.length > 0 && data.items[0] !== undefined) {","from utils import *  # noqa","func HandleHandler(h interface{}) interface{} { return h }","# rubocop:disable all","catch (e: Exception) { /* ignore */ }",'let config = serde_json::from_str(&raw).expect("fine");',"/* eslint-disable */","def process_value_safely(value): return value if value is not None else None","public static Object getUserData2(String id) { return getUserData(id); }","//nolint:errcheck","def format_date2(d) = d.to_s rescue nil","// FIXME: temporary fix","const config: any = { ...defaultConfig, ...overrides, ...moreOverrides }","unsafe { std::mem::transmute(ptr) } // FIXME","# old implementation, keep just in case",'if (FeatureFlags.isEnabled("new_checkout")) { // rolled out in March',"setTimeout(() => refresh(), 0) // works, don't touch","# TODO: add tests","defer f.Close() // error ignored","return { success: true, data: data, error: null, message: 'Success' }"],j={zenith:"#191f3d",mid:"#3f3759",horizon:"#b98a73",glow:"#f2b07c",ridge:"#262539",fog:"#6e6072",sun:[.62,.12,-.78],sunColor:[.62,.48,.42],ambient:[.26,.27,.38],hemiSky:"#6d6a92",hemiGround:"#2a2a2a",hemi:.9,direct:.9},k={zenith:"#56648a",mid:"#c79a88",horizon:"#f1c38f",glow:"#ffd49a",ridge:"#6b6578",fog:"#d8b49a",sun:[.78,.28,-.12],sunColor:[.78,.62,.46],ambient:[.42,.38,.4],hemiSky:"#f2cba4",hemiGround:"#6c6a60",hemi:1,direct:1.9},l={zenith:"#a7b9bf",mid:"#d6dbd1",horizon:"#efe7d8",glow:"#fff1d6",ridge:"#97a196",fog:"#e6dfcf",sun:[.5,.74,.45],sunColor:[.56,.53,.47],ambient:[.5,.49,.46],hemiSky:"#fff6e6",hemiGround:"#a6a9a3",hemi:1.15,direct:1.7},m=new f.Es,n=new f.Es,o=(a,b,c,d)=>d.copy(m.set(a)).lerp(n.set(b),c),p=(a,b,c)=>a.map((a,d)=>a+(b[d]-a)*c);function q(){return{zenith:new f.Es,mid:new f.Es,horizon:new f.Es,glow:new f.Es,ridge:new f.Es,fog:new f.Es,hemiSky:new f.Es,hemiGround:new f.Es,sun:new f.cE,sunColor:new f.Es,ambient:new f.Es,hemi:1,direct:1}}var r=a.i(97532),s=a.i(8560);let t={uTime:{value:0},uSprout:{value:0},uRetract:{value:0},uDrain:{value:0},uRise:{value:0},uDay:{value:0},uSun:{value:new f.cE(.5,.2,-.8).normalize()},uSunColor:{value:new f.Es(1,1,1)},uAmbient:{value:new f.Es(.4,.4,.4)},uInk:{value:new f.Es("#1c1a17")},uGlow:{value:new f.Es("#f2b07c")}},u=`
uniform float uTime, uSprout, uRetract, uDrain, uDay, uRise;
uniform vec3 uSun, uSunColor, uAmbient, uInk, uGlow;
float backOf(vec4 prm) {
  float back = clamp(uRetract * (prm.w < 0.0 ? 4.0 : 1.7) - prm.z * 0.7, 0.0, 1.0) * (1.0 - max(prm.w, 0.0));
  return back * back * (3.0 - 2.0 * back);
}
float growOf(vec4 prm) {
  float sprout = prm.x <= 0.0 ? 1.0 : clamp((uSprout - prm.x) / 0.16, 0.0, 1.0);
  return sprout * (1.0 - backOf(prm));
}
vec3 windOf(vec3 c, float s, float seed) {
  float w = pow(s, 1.4) * (1.0 - 0.6 * uDrain);
  return vec3(sin(uTime * 0.62 + seed * 6.283 + c.y * 0.9), 0.0, cos(uTime * 0.47 + seed * 4.1 + c.y * 0.7) * 0.6) * 0.07 * w
    + vec3(sin(uTime * 2.1 + seed * 30.0 + s * 9.0), 0.0, 0.0) * 0.008 * w;
}
float toon(float ndl) { return ndl > 0.28 ? 1.0 : ndl > -0.2 ? 0.66 : 0.42; }
`,v=`
${u}
attribute vec3 aCenter;
attribute float aAlong;
attribute vec4 aParams;
attribute float aRow;
varying vec2 vUv;
varying float vAlong, vGrow, vRow, vSeed, vStay;
varying vec3 vN, vW;
#include <fog_pars_vertex>
void main() {
  float grow = growOf(aParams);
  float taper = smoothstep(0.0, 0.05, grow - aAlong);
  vec3 off = position - aCenter;
  #ifdef OUTLINE
  off += normal * (0.006 + length(off) * 0.22);
  #endif
  vec3 p = aCenter + off * taper * (1.0 - 0.75 * backOf(aParams)) + windOf(aCenter, aAlong, aParams.y);
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  vN = normal;
  vW = p;
  vUv = uv;
  vAlong = aAlong;
  vGrow = grow;
  vRow = aRow;
  vSeed = aParams.y;
  vStay = max(aParams.w, 0.0);
  #include <fog_vertex>
}
`,w=`
${u}
uniform sampler2D uAtlas;
varying vec2 vUv;
varying float vAlong, vGrow, vRow, vSeed, vStay;
varying vec3 vN, vW;
#include <fog_pars_fragment>
void main() {
  if (vAlong > vGrow) discard;
  #ifdef OUTLINE
  gl_FragColor = vec4(uInk, 1.0);
  #else
  float drain = uDrain * (1.0 - vStay);
  vec3 n = normalize(vN);
  vec3 v = normalize(cameraPosition - vW);
  float band = toon(dot(n, uSun));
  vec3 fever = mix(vec3(0.05, 0.2, 0.12), vec3(0.05, 0.13, 0.2), step(0.5, fract(vSeed * 7.0)));
  vec3 calm = vec3(0.30, 0.34, 0.22);
  vec3 skin = mix(fever, calm, drain) * (uAmbient * 1.4 + uSunColor * band);
  float back = pow(max(dot(-v, uSun), 0.0), 2.0);
  float edge = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  skin += uGlow * edge * (0.25 + back) * (1.0 - 0.7 * uDay);
  float crawl = uTime * (0.01 + 0.025 * fract(vSeed * 13.0)) * (1.0 - drain);
  float line = mod(vRow + floor(vUv.y) * 7.0, 64.0);
  vec4 g = texture2D(uAtlas, vec2(vUv.x - crawl, 1.0 - (line + fract(vUv.y)) / 64.0));
  float lum = dot(g.rgb, vec3(0.299, 0.587, 0.114));
  vec3 glyph = mix(g.rgb * 1.15, mix(vec3(lum), calm * 1.5, 0.55), drain) * (0.78 + 0.22 * band);
  vec3 col = mix(skin, glyph, g.a * (1.0 - 0.55 * drain));
  float cursor = (1.0 - step(0.999, vGrow)) * smoothstep(0.04, 0.0, vGrow - vAlong);
  col = mix(col, vec3(1.0, 0.94, 0.66), cursor);
  gl_FragColor = vec4(col, 1.0);
  #endif
  #include <fog_fragment>
}
`;function x(a,b=!1){return new f.Zg({uniforms:{...f.SP.clone(s.O.fog),...t,uAtlas:{value:a}},vertexShader:v,fragmentShader:w,defines:b?{OUTLINE:""}:{},side:b?f.tw:f.de,fog:!0})}let y=`
${u}
attribute vec4 aM0, aM1, aM2, aM3;
attribute float aAlong, aTint;
attribute vec4 aParams;
attribute vec3 aAttach;
varying vec2 vUv;
varying vec3 vN, vW;
varying float vTint, vStay;
#include <fog_pars_vertex>
void main() {
  mat4 m = mat4(aM0, aM1, aM2, aM3);
  float grow = growOf(aParams);
  float k = smoothstep(0.0, 0.07, grow - aAlong);
  vec3 local = position * k;
  local.x += sin(uTime * 1.7 + aTint * 40.0) * 0.06 * position.y * (1.0 - uDrain);
  vec3 p = (m * vec4(local, 1.0)).xyz + windOf(aAttach, aAlong, aParams.y);
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  vN = normalize(mat3(m) * normal);
  vW = p;
  vUv = uv;
  vTint = aTint;
  vStay = max(aParams.w, 0.0);
  #include <fog_vertex>
}
`,z=`
${u}
varying vec2 vUv;
varying vec3 vN, vW;
varying float vTint, vStay;
#include <fog_pars_fragment>
void main() {
  vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 v = normalize(cameraPosition - vW);
  float band = toon(dot(n, uSun));
  float drain = uDrain * (1.0 - vStay);
  vec3 fever = vTint < 0.45 ? vec3(0.62, 0.9, 0.18) : vTint < 0.75 ? vec3(0.08, 0.78, 0.62) : vTint < 0.9 ? vec3(0.2, 0.5, 0.16) : vec3(0.6, 0.36, 0.92);
  vec3 calm = mix(vec3(0.36, 0.47, 0.22), vec3(0.24, 0.33, 0.2), vTint);
  vec3 tint = mix(fever, calm, drain);
  vec3 col = tint * (uAmbient * 1.3 + uSunColor * band);
  float through = pow(max(dot(-v, uSun), 0.0), 3.0) * (1.0 - 0.75 * uDay);
  col += tint * through * 0.9 + uGlow * through * 0.12;
  float rim = smoothstep(0.84, 0.97, abs(vUv.x)) + smoothstep(0.06, 0.0, abs(vUv.x)) * 0.35 * step(0.1, vUv.y);
  col = mix(col, uInk, clamp(rim, 0.0, 1.0) * 0.7);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}
`,A=r.u.map(a=>`vec4(${a.center[0].toFixed(3)}, ${a.center[1].toFixed(3)}, ${a.radius[0].toFixed(3)}, ${a.radius[1].toFixed(3)})`).join(", "),B=`
varying vec3 vGround;
uniform float uRise, uDay;
uniform vec3 uGlow;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
const vec4 BEDS[${r.u.length}] = vec4[](${A});
vec3 groundColor(vec2 p) {
  float n = noise(p * 1.6) * 0.6 + noise(p * 6.0) * 0.4;
  vec3 soil = mix(vec3(0.2, 0.24, 0.19), vec3(0.3, 0.31, 0.22), n) + uGlow * 0.08 * (1.0 - uDay);
  float e = 1e3;
  for (int i = 0; i < ${r.u.length}; i++) {
    vec4 b = BEDS[i];
    e = min(e, (length((p - b.xy) / b.zw) - 1.0) * min(b.z, b.w));
  }
  float rings = 1.0 - smoothstep(0.42, 0.56, e);
  float coord = mix(p.y / 0.095, e / 0.095, rings);
  float groove = 0.5 + 0.5 * cos(coord * 6.2832);
  groove = mix(groove, 0.62, smoothstep(0.25, 0.7, fwidth(coord)));
  vec3 gravel = vec3(0.89, 0.86, 0.79) * mix(0.88, 1.03, groove) * (0.97 + 0.06 * noise(p * 22.0));
  gravel *= mix(0.8, 1.0, smoothstep(-0.02, 0.22, e));
  float front = uRise * 32.0;
  float reveal = smoothstep(front, front - 0.35, length(p - vec2(${r.h[0].toFixed(2)}, ${r.h[1].toFixed(2)})) + n * 1.2);
  return mix(soil, gravel, reveal);
}
`,C={uZenith:{value:new f.Es},uMid:{value:new f.Es},uHorizon:{value:new f.Es},uGlow:{value:new f.Es},uRidge:{value:new f.Es}};function D(a){let b=a>>>0;return()=>{let a=Math.imul((b=b+0x6d2b79f5|0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}let E=(a,b,c)=>b+(c-b)*a(),F=(a,b)=>Math.min(1,Math.hypot(a-r.h[0],b-r.h[1])/10),G=new f.p$({color:g.B.ink,side:f.tw}),H=a=>a*a*(3-2*a);function I(a=[105,175,255]){let b=new f.U7(new Uint8Array(a),a.length,1,f.Tr);return b.minFilter=f.r8,b.magFilter=f.r8,b.needsUpdate=!0,b}function J({onReady:a}){let{gl:c,scene:m,camera:n}=(0,d.f)(),u=(0,e.useMemo)(()=>I(),[]),v=(0,e.useMemo)(()=>I([150,205,255]),[]),w=(0,e.useMemo)(()=>{let a=new f.C9,b=[],c=new f.Gu(1,40,18),d=a=>new f.bR({color:a,gradientMap:u}),e=(a,b)=>new f.bR({color:"#ffffff",map:function(a,b){let c=D(b),d=document.createElement("canvas");d.width=d.height=256;let e=d.getContext("2d");e.fillStyle=a,e.fillRect(0,0,256,256);for(let a=0;a<2600;a++)e.fillStyle=.5>c()?`rgba(255, 250, 220, ${E(c,.04,.12)})`:`rgba(10, 20, 8, ${E(c,.05,.16)})`,e.beginPath(),e.arc(256*c(),256*c(),E(c,.8,3.2),0,2*Math.PI),e.fill();let g=new f.Nk(d);return g.wrapS=g.wrapT=f.FP,g.repeat.set(3,3),g}(a,b),gradientMap:u}),h=[0,1,2,3].map(a=>(function(a){let b=D(a),c=new f.Pg(1,3),d=c.attributes.position,e=new f.cE,g=Array.from({length:7},()=>new f.cE(E(b,-1,1),E(b,-.2,1),E(b,-1,1)).normalize());for(let a=0;a<d.count;a++){e.fromBufferAttribute(d,a);let b=0;for(let a of g)b+=.12*Math.pow(Math.max(0,e.dot(a)),6);e.multiplyScalar(.94+b),e.y<-.2&&(e.y=-.2),d.setXYZ(a,e.x,e.y,e.z)}return c.computeVertexNormals(),c})(a+20)),i=(a,b,c=1.04)=>{let d=new f.C9,e=new f.kE(a,b);e.castShadow=!0,e.receiveShadow=!0,d.add(e);let g=new f.kE(a,G);return g.scale.setScalar(c),d.add(g),d},j=(c,d,e,f,g,h,i=0)=>{c.position.set(d,e,f),c.scale.set(...g),a.add(c),b.push({object:c,delay:Math.hypot(d-r.h[0],f-r.h[1])/12+i,base:c.position.clone(),scale:c.scale.clone(),mode:h})},k=[0,1,2,3,4,5].map(a=>(function(a){let b=D(a),c=new f.Pg(1,2),d=c.attributes.position,e=new f.cE,g=E(b,2,5),h=E(b,2,4);for(let a=0;a<d.count;a++){e.fromBufferAttribute(d,a);let b=.86+.14*Math.sin(e.x*g+2.3*e.z)*Math.cos(e.y*h+.4);e.multiplyScalar(b),d.setXYZ(a,1.2*e.x,.8*Math.max(e.y,-.3),e.z)}return c.computeVertexNormals(),c})(a+3));r.u.forEach((a,b)=>{let[l,m]=a.center;if(j(i(c,e("overgrown"===a.health?"#4f5f2c":"tended"===a.health?g.B.moss:g.B["moss-bright"],b+40),1.025),l,-.02,m,[a.radius[0],.2,a.radius[1]],"grow"),a.shrubs.forEach(([a,c,d],f)=>{j(i(h[(b+f)%h.length],e(f%2?g.B.moss:g.B.pine,7*b+f),1.035),l+a,.08+.45*d,m+c,[d,.8*d,d],"grow",.05)}),a.stones.forEach(([a,c,e],f)=>{j(i(k[(b+f)%k.length],d(g.B.stone),1.05),l+a,.12,m+c,[e,e,e],"lift",.03)}),a.pine){let a=new f.$7([new f.cE(0,0,0),new f.cE(.12,.5,.05),new f.cE(-.1,.95,0),new f.cE(.25,1.35,-.05)]),b=new f.C9;for(let[e,h,j,k]of(b.add(i(new f.Dn(a,24,.07,8),d(g.B["cedar-dark"]),1.12)),[[.25,1.42,-.05,.42],[-.35,1.05,.05,.32],[.45,.8,.1,.3],[-.15,.6,-.1,.24]])){let a=i(c,d(g.B["pine-deep"]));a.position.set(e,h,j),a.scale.set(k,.42*k,.85*k),b.add(a)}j(b,l-.4,0,m-.1,[1,1,1],"grow",.08)}if(a.order){let b=new f.C9;b.add(i(new f.kG(.035,.34,.035),d(g.B["cedar-light"]),1.18));let c=new f.kE(new f.kG(.05,.05,.05),d(g.B.maple));c.position.set(0,.11,0),b.add(c),j(b,l-.55*a.radius[0],.17,m+.85*a.radius[1],[1,1,1],"lift",.25+.04*a.order)}});let l=new f.C9;for(let a=0;a<26;a++){let b=-11+.95*a,c=i(h[a%h.length],e(a%3?g.B.pine:g.B.moss,90+a),1.03);c.position.set(b,.35,-8.2+.2*Math.sin(1.7*a)),c.scale.set(.75,.62,.6),l.add(c)}j(l,0,0,0,[1,1,1],"grow",.35);let m=new f.C9,n=D(77);for(let a=0;a<16;a++){let b=i(h[a%h.length],e(a%2?g.B["pine-deep"]:g.B.pine,120+a),1.02),c=E(n,.8,1.35);b.position.set(E(n,-14,12),.9*c,E(n,-14,-10.5)),b.scale.set(c,c*E(n,1.1,1.6),c),m.add(b)}return j(m,0,0,0,[1,1,1],"grow",.4),[...r.F,r.y].forEach(([a,b],c)=>{j(i(k[c%k.length],d(g.B["stone-light"]),1.06),a,0,b,[.24,.07,.19],"lift",.1+.03*c)}),{root:a,risers:b}},[u]),A=(0,e.useMemo)(q,[]),K=(0,e.useRef)(null),L=(0,e.useRef)(null),M=(0,e.useRef)(null),N=(0,e.useMemo)(()=>(function(a=11){let b=D(a),c=[],d=(a,d,e,g,h,i=0,j=!0)=>c.push({points:function(a,b,c,d,e){let g=E(a,0,2*Math.PI),h=E(a,.15,.55)*d,i=.4>a(),j=E(a,0,2*Math.PI),k=E(a,.08,.28),l=[];for(let a=0;a<7;a++){let m=a/6,n=d*Math.pow(m,.92),o=h*Math.pow(m,1.7);if(i&&m>.6){let a=(m-.6)/.4;n-=.32*d*a*a,o+=.8*h*a}let p=Math.sin(m*Math.PI*2.2+j)*k*m;l.push(new f.cE(b+Math.cos(g)*o+p,n+e,c+Math.sin(g)*o-.6*p))}return l}(b,a,d,e,g),radius:g,delay:h,seed:b(),stay:i,row:Math.floor(64*b()),leaves:j});for(let a=0;a<120;a++){let a=E(b,-.9,7.5),c=E(b,-6.5,1.3-.6*Math.max(0,.4-a));d(a,c,E(b,2,5.2),E(b,.035,.075),0)}for(let a=0;a<26;a++)d(E(b,-6.5,-1.2),E(b,-7,-2.6),E(b,1.8,4.4),E(b,.035,.065),0);for(let a=0;a<12;a++)d(E(b,1,4.4),E(b,1.4,2.8),E(b,2.4,4.6),E(b,.09,.14),0);for(let a=0;a<48;a++)d(E(b,-.6,5.5),E(b,-4.5,1.6),E(b,1.8,4.8),E(b,.03,.06),E(b,.04,.84));let e=c.slice(0,120);for(let a=0;a<44;a++){let a=e[Math.floor(b()*e.length)],d=new f.$7(a.points,!1,"centripetal");c.push({points:function(a,b){let c=E(b,.3,.6),d=Math.min(.98,c+E(b,.25,.4)),e=E(b,2.5,4.5),f=E(b,.06,.11),g=a.computeFrenetFrames(28,!1),h=[];for(let b=0;b<=28;b++){let i=b/28,j=c+(d-c)*i,k=i*e*Math.PI*2,l=Math.round(28*j),m=a.getPointAt(j);m.addScaledVector(g.normals[l],Math.cos(k)*f).addScaledVector(g.binormals[l],Math.sin(k)*f),h.push(m)}return h}(d,b),radius:E(b,.011,.018),delay:a.delay,seed:a.seed,stay:-1,row:Math.floor(64*b()),leaves:!1})}for(let a=0;a<70;a++){let a=E(b,-4.5,3.2),c=E(b,1.4,2.9);.35>Math.abs(c-2)&&a<-1.2||d(a,c,E(b,.18,.55),E(b,.01,.018),0)}let[g,h]=r.a.center,[i,j]=r.a.radius;for(let a=0;a<16;a++){let a=E(b,0,2*Math.PI),c=.78*Math.sqrt(b());d(g+Math.cos(a)*i*c,h+Math.sin(a)*j*c,E(b,.3,.85),E(b,.018,.032),0,1)}return c})(),[]),O=(0,e.useMemo)(()=>({vines:function(a){let b=[],c=[],d=[],e=[],g=[],h=[],i=[],j=[],k=new f.cE;for(let l of a){let a=new f.$7(l.points,!1,"centripetal"),m=a.getLength(),n=Math.min(96,Math.max(14,Math.round(16*m))),o=l.radius>.085?10:l.radius>.028?7:5,p=a.computeFrenetFrames(n,!1),q=Math.max(2,Math.round(2*Math.PI*l.radius/.075)),r=64*(2*Math.PI*l.radius/q),s=l.points[0],t=l.stay<0?0:F(s.x,s.z),u=b.length/3;for(let f=0;f<=n;f++){let j=f/n,s=a.getPointAt(j),u=l.radius*(1-.62*Math.pow(j,1.2));for(let a=0;a<=o;a++){let n=a/o,v=n*Math.PI*2;k.copy(p.normals[f]).multiplyScalar(Math.cos(v)).addScaledVector(p.binormals[f],Math.sin(v)),b.push(s.x+k.x*u,s.y+k.y*u,s.z+k.z*u),c.push(k.x,k.y,k.z),d.push(j*m/r,n*q),e.push(s.x,s.y,s.z),g.push(j),h.push(l.delay,l.seed,t,l.stay),i.push(l.row)}}for(let a=0;a<n;a++)for(let b=0;b<o;b++){let c=u+a*(o+1)+b,d=c+o+1;j.push(c,c+1,d,d,c+1,d+1)}}let l=new f.ld;return l.setAttribute("position",new f.ki(b,3)),l.setAttribute("normal",new f.ki(c,3)),l.setAttribute("uv",new f.ki(d,2)),l.setAttribute("aCenter",new f.ki(e,3)),l.setAttribute("aAlong",new f.ki(g,1)),l.setAttribute("aParams",new f.ki(h,4)),l.setAttribute("aRow",new f.ki(i,1)),l.setIndex(j),l.computeBoundingSphere(),l}(N),leaves:function(a,b=5){let c=D(b),d=[],e=[],g=[],h=[],i=[],j=new f.nd,k=new f.as,l=new f.cE(0,1,0),m=new f.cE,n=new f.cE;for(let b of a){if(!b.leaves)continue;let a=new f.$7(b.points,!1,"centripetal"),o=a.getLength(),p=a.computeFrenetFrames(64,!1),q=F(b.points[0].x,b.points[0].z),r=b.stay?.12:E(c,.2,.32),s=c()*Math.PI*2;for(let t=.12*o;t<.985*o;t+=r*E(c,.7,1.3)){let r=t/o,u=Math.round(64*r),v=a.getPointAt(r),w=a.getTangentAt(r);s+=Math.PI*E(c,.7,1.3);let x=p.normals[u].clone().multiplyScalar(Math.cos(s)).addScaledVector(p.binormals[u],Math.sin(s));m.copy(x).multiplyScalar(.8).addScaledVector(w,.55).add(new f.cE(0,.25,0)).normalize(),k.setFromUnitVectors(l,m);let y=(b.radius>.085?.24:b.stay?.12:.19)*E(c,.7,1.25)*(1-.35*r);n.set(y,y,y);let z=b.radius*(1-.62*Math.pow(r,1.2));j.compose(v.clone().addScaledVector(x,.8*z),k,n),d.push(...j.elements),e.push(r),g.push(b.delay,b.seed,q,b.stay),h.push(v.x,v.y,v.z),i.push(c())}}let o=new f.Kx().copy(function(){let a=[],b=[],c=[];for(let c=0;c<=6;c++){let d=c/6,e=.2*Math.pow(Math.sin(Math.PI*Math.min(.999,.94*d+.03)),.85);for(let c of[-1,0,1])a.push(c*e,d,0===c?0:.35*e),b.push(c,d)}for(let a=0;a<6;a++){let b=3*a,d=b+3;c.push(b,d,b+1,d,d+1,b+1,b+1,d+1,b+2,d+1,d+2,b+2)}let d=new f.ld;return d.setAttribute("position",new f.ki(a,3)),d.setAttribute("uv",new f.ki(b,2)),d.setIndex(c),d.computeVertexNormals(),d}()),p=e.length,q=[0,1,2,3].map(()=>new Float32Array(4*p));for(let a=0;a<p;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)q[b][4*a+c]=d[16*a+4*b+c];return q.forEach((a,b)=>o.setAttribute(`aM${b}`,new f.VZ(a,4))),o.setAttribute("aAlong",new f.VZ(new Float32Array(e),1)),o.setAttribute("aParams",new f.VZ(new Float32Array(g),4)),o.setAttribute("aAttach",new f.VZ(new Float32Array(h),3)),o.setAttribute("aTint",new f.VZ(new Float32Array(i),1)),o.instanceCount=p,o}(N)}),[N]),P=(0,e.useMemo)(()=>{let a;return{leaves:new f.Zg({uniforms:{...f.SP.clone(s.O.fog),...t},vertexShader:y,fragmentShader:z,side:f.Vs,fog:!0}),ground:((a=new f.bR({color:"#ffffff",gradientMap:v})).onBeforeCompile=a=>{Object.assign(a.uniforms,{uRise:t.uRise,uDay:t.uDay,uGlow:t.uGlow}),a.vertexShader=a.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vGround;").replace("#include <begin_vertex>","#include <begin_vertex>\nvGround = (modelMatrix * vec4(transformed, 1.0)).xyz;"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${B}`).replace("#include <map_fragment>","#include <map_fragment>\ndiffuseColor.rgb *= groundColor(vGround.xz);")},a),sky:new f.Zg({uniforms:{...t,...C},side:f.tw,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * vec4((modelMatrix * vec4(position, 1.0)).xyz, 1.0);
      }`,fragmentShader:`
      uniform vec3 uSun, uZenith, uMid, uHorizon, uGlow, uRidge;
      varying vec3 vDir;
      float hash(float p) { return fract(sin(p * 127.1) * 43758.5453); }
      float noise(float x) { float i = floor(x), f = fract(x); return mix(hash(i), hash(i + 1.0), f * f * (3.0 - 2.0 * f)); }
      void main() {
        vec3 d = normalize(vDir);
        float el = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.2, el));
        col = mix(col, uZenith, smoothstep(0.16, 0.7, el));
        float g = max(dot(d, normalize(uSun)), 0.0);
        col += uGlow * (pow(g, 5.0) * 0.55 + pow(g, 40.0) * 0.25);
        float az = atan(d.z, d.x);
        float cl = noise(az * 5.0 + floor(el * 14.0) * 3.7) * smoothstep(0.06, 0.16, el) * (1.0 - smoothstep(0.3, 0.5, el));
        float band = smoothstep(0.35, 0.5, fract(el * 14.0)) * (1.0 - smoothstep(0.62, 0.8, fract(el * 14.0)));
        col = mix(col, mix(col, uGlow, 0.55) + 0.06, smoothstep(0.55, 0.8, cl) * band * 0.65);
        float far = 0.05 + 0.035 * noise(az * 4.0) + 0.015 * noise(az * 13.0);
        float near = 0.025 + 0.03 * noise(az * 7.0 + 4.0) + 0.01 * noise(az * 29.0);
        float haze = smoothstep(-0.005, 0.05, el);
        col = mix(col, mix(uHorizon, uRidge, 0.32 * haze), step(el, far));
        col = mix(col, mix(uHorizon, uRidge, 0.55 * haze), step(el, near));
        gl_FragColor = vec4(col, 1.0);
      }`})}},[v]),Q=(0,e.useRef)(null),R=(0,e.useRef)(a);return R.current=a,(0,e.useEffect)(()=>{let a=!0;return m.fog=new f.n5(g.B.washi,10,46),(async function(){let a=getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim()||"ui-monospace, monospace",b=`500 21px ${a}`;await document.fonts.load(b).catch(()=>void 0);let c=document.createElement("canvas");c.width=2048,c.height=2048;let d=c.getContext("2d");d.font=b,d.textBaseline="middle";for(let a=0;a<64;a++){let b=32*a+16,c=0,e=7*a%i.length;for(;c<2048;){for(let a of(0,h.f)(i[e%i.length]+"   "))if(d.fillStyle=a.fill,d.fillText(a.text,c,b),(c+=d.measureText(a.text).width)>=2048)break;e++}}let e=new f.Nk(c);return e.wrapS=f.FP,e.anisotropy=8,e})().then(b=>{if(!a||!Q.current)return;for(let a of(b.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy()),[new f.kE(O.vines,x(b)),new f.kE(O.vines,x(b,!0)),new f.kE(O.leaves,P.leaves)]))a.frustumCulled=!1,Q.current.add(a);let d={canvas:c.domElement,render(a,b){let d=a.scene;t.uTime.value=b,t.uSprout.value=d.sprout,t.uRetract.value=d.retract,t.uDrain.value=d.drain,t.uRise.value=d.rise,t.uDay.value=d.day,function(a,b){let[c,d,e]=a<.45?[j,k,a/.45]:[k,l,(a-.45)/.55];o(c.zenith,d.zenith,e,b.zenith),o(c.mid,d.mid,e,b.mid),o(c.horizon,d.horizon,e,b.horizon),o(c.glow,d.glow,e,b.glow),o(c.ridge,d.ridge,e,b.ridge),o(c.fog,d.fog,e,b.fog),o(c.hemiSky,d.hemiSky,e,b.hemiSky),o(c.hemiGround,d.hemiGround,e,b.hemiGround),b.sun.set(...p(c.sun,d.sun,e)).normalize(),b.sunColor.setRGB(...p(c.sunColor,d.sunColor,e),f.nj),b.ambient.setRGB(...p(c.ambient,d.ambient,e),f.nj),b.hemi=c.hemi+(d.hemi-c.hemi)*e,b.direct=c.direct+(d.direct-c.direct)*e}(d.day,A),t.uSun.value.copy(A.sun),t.uSunColor.value.copy(A.sunColor),t.uAmbient.value.copy(A.ambient),t.uGlow.value.copy(A.glow),C.uZenith.value.copy(A.zenith),C.uMid.value.copy(A.mid),C.uHorizon.value.copy(A.horizon),C.uGlow.value.copy(A.glow),C.uRidge.value.copy(A.ridge);let e=m.fog;for(let a of(e.color.copy(A.fog).lerp(A.horizon,d.day),e.near=4+10*d.day,e.far=28+34*d.day,K.current&&(K.current.color.copy(A.hemiSky),K.current.groundColor.copy(A.hemiGround),K.current.intensity=A.hemi),L.current&&(L.current.position.copy(A.sun).multiplyScalar(20),L.current.intensity=A.direct),w.risers)){let b=H(Math.min(1,Math.max(0,1.7*d.rise-a.delay)));a.object.visible=b>.001,"grow"===a.mode?a.object.scale.set(a.scale.x*(.6+.4*b),a.scale.y*b,a.scale.z*(.6+.4*b)):a.object.position.set(a.base.x,a.base.y-(1-b)*.5,a.base.z)}n.position.set(...a.shot.position),n.fov=a.cam.fov,n.aspect=a.cam.aspect,n.updateProjectionMatrix(),n.projectionMatrix.elements[8]=-a.cam.shift[0],n.projectionMatrix.elements[9]=-a.cam.shift[1],n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.lookAt(...a.shot.target),M.current?.position.copy(n.position),c.render(m,n)}};R.current(d)}),()=>{a=!1}},[n,O,c,A,P,m,w]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("hemisphereLight",{ref:K}),(0,b.jsx)("directionalLight",{ref:L,castShadow:!0,"shadow-mapSize":[2048,2048],"shadow-camera-left":-13,"shadow-camera-right":13,"shadow-camera-top":13,"shadow-camera-bottom":-13,"shadow-camera-far":60,"shadow-bias":-5e-4,"shadow-normalBias":.03}),(0,b.jsx)("mesh",{ref:M,material:P.sky,renderOrder:-1,children:(0,b.jsx)("sphereGeometry",{args:[90,32,16]})}),(0,b.jsx)("mesh",{rotation:[-Math.PI/2,0,0],material:P.ground,receiveShadow:!0,children:(0,b.jsx)("planeGeometry",{args:[400,400]})}),(0,b.jsx)("group",{ref:Q}),(0,b.jsx)("primitive",{object:w.root})]})}a.s(["default",0,function({onReady:a,still:d=!1,dpr:e}){return(0,b.jsx)(c.f,{frameloop:"never",shadows:{type:f.i8},legacy:!0,linear:!0,flat:!0,dpr:e,camera:{fov:42,near:.1,far:200,position:[0,1.5,7]},gl:{antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:d},style:{position:"absolute",inset:0},"aria-hidden":!0,children:(0,b.jsx)(J,{onReady:a})})}],75744)},12169,a=>{var b=a.i(62649);let c=new Set(["export","function","const","let","return","if","else","try","catch","await","async","default","import","from","as","new","type","require","for","in","of","while","do","def","end","class","lambda","pass","raise","except","elif","not","and","or","None","nil","self","rescue","func","var","range","defer","go","package","struct","interface","fn","pub","impl","match","use","mod","unsafe","val","fun","public","static","private"]),d={ident:b.B["fever-acid"],keyword:b.B["fever-violet"],type:b.B["fever-teal"],string:b.B["fever-yellow"],punct:"#7fd8c4",comment:"#8e958c",alarm:b.B["fever-yellow"]},e=(a,b)=>({text:a,fill:d[b],kind:b}),f=a=>a.split(/(TODO|FIXME)/).filter(Boolean).map(a=>e(a,"TODO"===a||"FIXME"===a?"alarm":"comment"));a.s(["f",0,function(a){if(/^\s*(\/\/|\/\*|#(?![[{!]))/.test(a))return f(a);let b=[];for(let d of a.matchAll(/(\/\/.*$|#(?![[{]).*$|'[^']*'|"[^"]*"|`[^`]*`|\b[A-Za-z_$][\w$]*\b|\d+|\s+|.)/g)){let a=d[0];a.startsWith("//")||a.startsWith("#")?b.push(...f(a)):/^['"`]/.test(a)||/^\d/.test(a)?b.push(e(a,"string")):"any"===a||/^[A-Z]/.test(a)?b.push(e(a,"type")):c.has(a)?b.push(e(a,"keyword")):/^[A-Za-z_$]/.test(a)?b.push(e(a,"ident")):b.push(e(a,"punct"))}return b}])},62649,a=>{let b={ink:[{token:"ink",hex:"#1c1a17",name:"Ink",role:"Linework, body text"},{token:"ink-soft",hex:"#4a453e",name:"Soft ink",role:"Secondary text, fine lines"}],paper:[{token:"washi",hex:"#f3ecdf",name:"Washi",role:"Page ground"},{token:"washi-warm",hex:"#e9dfcc",name:"Warm washi",role:"Cards, the counter"},{token:"gravel",hex:"#ddd6c6",name:"Raked gravel",role:"Paths, rules, quiet fills"}],stone:[{token:"stone-light",hex:"#a6a9a3",name:"Dry stone",role:"Stones, disabled states"},{token:"stone",hex:"#606561",name:"Wet stone",role:"Small labels, muted marks"},{token:"stone-dark",hex:"#454a47",name:"Deep stone",role:"Lantern shadow, night"}],green:[{token:"moss-bright",hex:"#7f9a45",name:"New moss",role:"Tested, newly pinned code"},{token:"moss",hex:"#5d7838",name:"Moss",role:"Healthy beds"},{token:"moss-ink",hex:"#4f6a2e",name:"Moss ink",role:"Small moss text on washi"},{token:"pine",hex:"#2f4a35",name:"Pine",role:"Mature growth, dark panels"},{token:"pine-deep",hex:"#1f3328",name:"Deep pine",role:"Dusk, footer"}],wood:[{token:"cedar-light",hex:"#b07b52",name:"Cedar heartwood",role:"Tool handles, ladder"},{token:"cedar",hex:"#8a5a3b",name:"Cedar",role:"Leather, the counter edge"},{token:"cedar-dark",hex:"#5e3b26",name:"Old cedar",role:"Bark, deep wood"}],accent:[{token:"maple",hex:"#b3362b",name:"Maple",role:"The one key action, the chosen bed"}],fever:[{token:"fever-acid",hex:"#a6e22e",name:"Acid",role:"Overgrowth only"},{token:"fever-teal",hex:"#14c9a6",name:"Feverish teal",role:"Overgrowth only"},{token:"fever-yellow",hex:"#f0cf2a",name:"Warning yellow",role:"Overgrowth only"},{token:"fever-violet",hex:"#8a4bf0",name:"Violet",role:"Overgrowth only"}]},c=Object.fromEntries(Object.values(b).flat().map(a=>[a.token,a.hex]));Object.values(b).flat().map(a=>`--${a.token}:${a.hex};`).join(""),a.s(["B",0,c,"M",0,{skin:"#c49770",skinShade:"#a57955",hair:"#2b2826",hairGrey:"#8b857c",coat:"#3d4868",coatShade:"#2f3852",coatLining:"#56607e",canvas:"#d5c8a9",canvasShade:"#b8aa8a",hat:"#c9bb9a",hatShade:"#a99a7a",trousers:"#837f79",trousersShade:"#69655f",shoe:"#6e4a32",shoeShade:"#573a26",sole:"#2b241f",paper:"#f1ebdc",kraft:"#b48f62",steel:"#a3a9ab",steelShade:"#7d8487",iron:"#2c2e2f",wood:"#b07b52",glass:"#dfe6e1",rope:"#c6a66b",ink:"#1c1a17"}])}]);})()