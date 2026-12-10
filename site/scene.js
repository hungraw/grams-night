// The porch in 3D: Grandma June looks out through her open front door at whoever knocked
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#1c2740');
const cam = new THREE.PerspectiveCamera(40, 1, .1, 80);
const look = new THREE.Vector3(), camAt = new THREE.Vector3(0, 0, 13);
const loader = new THREE.TextureLoader();
const tex = url => { const t = loader.load(url); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

// paper layers, back to front: street, rain, porch, (visitor), doorway; each casts a soft shadow on the one behind
function layer(url, w, h, z, shadow = true) {
  const g = new THREE.Group(); g.position.z = z;
  const map = tex(url);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: .02 }));
  g.add(m);
  if (shadow) { const sh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: '#000', alphaMap: map, transparent: true, opacity: .45, depthWrite: false })); sh.position.set(.12, -.16, -.05); g.add(sh); }
  scene.add(g); return g;
}
const PW = 16, PH = 9;
layer('art/street.webp', PW * 1.7, PH * 1.7, -7, false);
const N = 500, rp = new Float32Array(N * 6);
for (let i = 0; i < N; i++) { const x = (Math.random() - .5) * 22, y = Math.random() * 12 - 6, z = -6 + Math.random() * 5; rp.set([x, y, z, x + .03, y - .35, z], i * 6); }
const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rp, 3));
scene.add(new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: '#cfe0ff', transparent: true, opacity: .35 })));
layer('art/porch.webp', PW, PH, 0);
const frame = layer('art/frame.webp', PW * 3, PH * 2, 1.2);
frame.scale.setScalar((13 - 1.2) / 13);  // keep the doorway lined up with the porch from the camera's view
const warm = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ color: '#ffb35a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
warm.position.z = 2.3; scene.add(warm);
const MAT = new THREE.Vector3(.1, -3.3, .4);

// visitor: a paper cut-out that pops up from the porch; its face can burn away to empty static
const visMat = new THREE.ShaderMaterial({
  transparent: true,
  uniforms: { map: { value: null }, burn: { value: -.2 }, time: { value: 0 }, fade: { value: 1 }, edge: { value: new THREE.Color('#ff6b4a') } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D map; uniform float burn, time, fade; uniform vec3 edge; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.03; a*=.5; } return v; }
    void main(){
      vec4 t=texture2D(map,vUv); if(t.a<.45) discard;
      float k=fbm(vUv*4.5)*.8 + (1.-vUv.y)*.35;
      vec3 c=t.rgb;
      if(k<burn){ float s=h(floor(vUv*vec2(160.,210.))+floor(time*20.)); c=mix(vec3(.08,.1,.16),vec3(.62,.78,.95),s*.75)*(.75+.25*step(.5,fract(vUv.y*90.+time*2.))); }
      c=mix(c,edge*2.2,smoothstep(.05,0.,abs(k-burn))*step(0.,burn));
      gl_FragColor=vec4(c,t.a*fade);
    }`,
});
const visGeo = new THREE.PlaneGeometry(1, 1); visGeo.translate(0, .5, 0);
const visitor = new THREE.Mesh(visGeo, visMat);
const pivot = new THREE.Group(); pivot.position.set(.3, -5.2, .7); pivot.add(visitor); scene.add(pivot);
const shadow = new THREE.Mesh(visGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: visMat.uniforms.map, a: { value: 0 } }, vertexShader: visMat.vertexShader, fragmentShader: 'uniform sampler2D map; uniform float a; varying vec2 vUv; void main(){ gl_FragColor=vec4(0.,0.,0.,texture2D(map,vUv).a*a); }' }));
shadow.position.set(.14, -.18, -.06); visitor.add(shadow);
const glow = new THREE.Mesh(new THREE.PlaneGeometry(.22, .36), new THREE.MeshBasicMaterial({ color: '#bff7d0', transparent: true, opacity: 0 }));
pivot.add(glow);

// bills that fly off toward the visitor when Grandma pays
const bills = [];
for (let i = 0; i < 24; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(.8, .36), new THREE.MeshBasicMaterial({ color: '#8fcf7a', side: THREE.DoubleSide })); b.visible = false; scene.add(b); bills.push(b); }
const masks = [];

// post: soft paper grain and a shudder while a mask tears
const post = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, glitch: { value: 0 }, flash: { value: new THREE.Vector4(0, 0, 0, 0) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time, glitch; uniform vec4 flash; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 uv=vUv; float g=glitch*step(.72,h(vec2(floor(vUv.y*36.),floor(time*18.)))); uv.x+=g*(h(vec2(time,1.))-.5)*.1;
      vec3 c=vec3(texture2D(tDiffuse,uv+vec2(glitch*.01,0.)).r,texture2D(tDiffuse,uv).g,texture2D(tDiffuse,uv-vec2(glitch*.01,0.)).b);
      c*=.95+.07*h(floor(vUv*vec2(900.,600.)));
      c=mix(c,flash.rgb,flash.a*(.4+.6*length(vUv-.5)));
      c*=1.-.35*smoothstep(.45,.95,length((vUv-.5)*vec2(1.,.8)));
      gl_FragColor=vec4(c,1.);
    }`,
});
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, cam));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), .35, .5, .82));
composer.addPass(post);

let wide = true;
function size() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); composer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
  wide = w >= 900;
}
addEventListener('resize', size); size();

// animation state
const S = { pop: 0, popTo: 0, burnTo: -.2, glitch: 0, flash: 0, flashCol: new THREE.Color(), sag: 0, sagTo: 0, ring: 0, open: 0, openTo: 0, pull: 0, pullTo: 0, bills: -1, gone: false };
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime, e = k => 1 - Math.exp(-dt * k);
  S.pop += (S.popTo - S.pop) * e(5);
  const over = S.popTo === 1 ? Math.sin(Math.min(S.pop, 1) * Math.PI) * .12 : 0;
  pivot.rotation.x = (-Math.PI / 2) * (1 - S.pop) - over + S.sag * .18;
  shadow.material.uniforms.a.value = .42 * visMat.uniforms.fade.value; pivot.visible = S.pop > .03 || S.popTo === 1;
  S.sag += (S.sagTo - S.sag) * e(2);
  visMat.uniforms.time.value = t;
  visMat.uniforms.burn.value += (S.burnTo - visMat.uniforms.burn.value) * e(.7);
  if (visMat.uniforms.burn.value > 1.15 && !S.gone) visMat.uniforms.fade.value = Math.max(0, visMat.uniforms.fade.value - dt * (Math.random() < .25 ? 2.2 : .5));
  visitor.position.y = Math.sin(t * 1.7) * .01 + (S.ring > 0 ? Math.abs(Math.sin(t * 22)) * .015 : 0);
  S.ring = Math.max(0, S.ring - dt); glow.material.opacity = S.ring > 0 ? .55 + .45 * Math.sin(t * 20) : Math.max(0, glow.material.opacity - dt * 2);
  S.glitch = Math.max(0, S.glitch - dt); post.uniforms.glitch.value = Math.min(1, S.glitch);
  S.flash = Math.max(0, S.flash - dt * .9); post.uniforms.flash.value.set(S.flashCol.r, S.flashCol.g, S.flashCol.b, S.flash * .5);
  S.open += (S.openTo - S.open) * e(2); warm.material.opacity = S.open * .22;
  S.pull += (S.pullTo - S.pull) * e(1.2);
  // frame the doorway clear of the panel: to the left on wide screens, higher on phones
  const dist = wide ? 13 : 13 * Math.min(1.9, Math.max(1.2, 1.15 / cam.aspect));
  const zx = wide ? 2.2 : 0, zy = wide ? 0 : -2.2;
  const ex = MAT.x, ey = MAT.y + 1.4;
  look.set(zx + (ex - zx) * S.pull, zy + (ey - zy) * S.pull, 0);
  cam.position.set(look.x + Math.sin(t * .3) * .25, look.y + Math.cos(t * .23) * .12, dist - S.pull * (dist - 7));
  cam.lookAt(look);
  if (S.bills >= 0) { S.bills += dt; bills.forEach((b, i) => { const k = Math.max(0, S.bills - i * .04); b.visible = k > 0 && k < 1.6; b.position.set(Math.sin(i * 2.3) * 2 * k, -1 + k * 4 - k * k * 2, 6 - k * 5); b.rotation.set(k * 6 + i, k * 4, i); }); if (S.bills > 2.6) { S.bills = -1; bills.forEach(b => b.visible = false); } }
  const a = rainGeo.attributes.position.array; for (let i = 0; i < N; i++) { let y = a[i * 6 + 1] - dt * 9; if (y < 0) y += 9; a[i * 6 + 1] = y; a[i * 6 + 4] = y - .3; } rainGeo.attributes.position.needsUpdate = true;
  post.uniforms.time.value = t;
  composer.render();
});

export function show(img) {
  return new Promise(res => {
    const done = tex => {
      tex.colorSpace = THREE.SRGBColorSpace; visMat.uniforms.map.value = tex;
      const a = tex.image.width / tex.image.height; visitor.scale.set(a * 7.4, 7.4, 1);
      glow.position.set(a * 2.2, 3.2, .05); glow.scale.setScalar(3);
      Object.assign(S, { popTo: 1, pop: 0, burnTo: -.2, sag: 0, sagTo: 0, openTo: 0, gone: false });
      visMat.uniforms.burn.value = -.2; visMat.uniforms.fade.value = 1; visMat.uniforms.edge.value.set('#ff6b4a');
      res();
    };
    loader.load(img, done, undefined, () => loader.load('art/danny.webp', done));
  });
}
export const hide = () => { S.popTo = 0; S.openTo = 0; };
export function unmask(good) { visMat.uniforms.edge.value.set(good ? '#7df3c0' : '#ff5a4a'); S.burnTo = 1.35; S.glitch = 1.3; flash(good ? '#7df3c0' : '#ff5a4a'); }
export function pay() { S.bills = 0; flash('#ff5a4a'); }
export function real() { S.ring = 1.6; S.openTo = 1; flash('#ffd27a'); }
export function sad() { S.sagTo = 1; S.openTo = 0; }
export function flash(c) { S.flashCol.set(c); S.flash = 1; }
export function dropMask(img, i) {
  loader.load(img, tex => {
    tex.colorSpace = THREE.SRGBColorSpace; tex.repeat.set(.6, .26); tex.offset.set(.2, .72);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.75, .62), new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: .45 }));
    m.rotation.z = (Math.random() - .5) * .9; m.position.set(MAT.x - 1.5 + i * .72, MAT.y + .35 + (i % 2) * .18, MAT.z + .02 * i);
    scene.add(m); masks.push(m);
  }, undefined, () => i >= 0 && img !== 'art/danny.webp' && dropMask('art/danny.webp', i));
}
export function ending() { S.pullTo = 1; S.popTo = 0; }
export function reset() { masks.forEach(m => scene.remove(m)); masks.length = 0; S.pullTo = 0; }
