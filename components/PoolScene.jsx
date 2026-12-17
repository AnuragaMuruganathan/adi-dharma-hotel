"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

const VERT = `varying vec2 vUv; varying vec3 vW;
void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;

const PANEL = `precision highp float; varying vec2 vUv;
uniform sampler2D uA,uB; uniform float uMix,uTime; uniform vec2 uHalf,uCropA,uCropB;
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
  vec2 u=vUv; float s=sin(uMix*3.14159);
  vec2 d=vec2(sin(u.y*22.+uTime*3.)+sin(u.y*9.-uTime*2.),cos(u.x*16.+uTime*2.))*.012*s;
  float edge=u.y+sin(u.x*9.+uTime*1.5)*.03; float m=smoothstep(edge-.08,edge+.08,uMix*1.3-.12);
  vec3 a=texture2D(uA,(u-.5)*uCropA+.5+d).rgb, b=texture2D(uB,(u-.5)*uCropB+.5+d).rgb;
  float e=box((vUv-.5)*uHalf*2.,uHalf,.07); float al=1.-smoothstep(-.006,.004,e);
  gl_FragColor=vec4(mix(a,b,m),al);
  #include <colorspace_fragment>
}`;

// The water traces each reflected ray back to the three photo panels, so ripples bend a true mirror image.
const WATER = `precision highp float; varying vec3 vW;
uniform float uTime; uniform mat4 uInv[3]; uniform vec2 uHalf[3]; uniform vec2 uCrop[3]; uniform vec2 uCropB;
uniform sampler2D u0,u1,u2,uB; uniform float uMix; uniform vec3 uRip[6]; uniform vec3 uSky; uniform vec2 uFade;
vec2 wave(vec2 p){
  vec2 g=vec2(0.); float a=.030,f=2.1; mat2 r=mat2(.80,.60,-.60,.80); vec2 d=vec2(.9,.43);
  for(int i=0;i<7;i++){ float ph=dot(p,d)*f+uTime*(.75+f*.16)+float(i)*1.7; g+=d*cos(ph+sin(ph*.5+p.x)*.8)*a; d=r*d; f*=1.55; a*=.80; p+=g*.35; }
  return g;
}
vec3 smp(int i,vec2 uv){ vec2 q=(uv-.5)*uCrop[i]+.5;
  vec3 c0=mix(texture2D(u0,q).rgb,texture2D(uB,(uv-.5)*uCropB+.5).rgb,smoothstep(uv.y-.08,uv.y+.08,uMix*1.3-.12));
  vec3 c1=texture2D(u1,q).rgb, c2=texture2D(u2,q).rgb;
  return i==0?c0:(i==1?c1:c2); }
void main(){
  vec2 g=wave(vW.xz);
  for(int i=0;i<6;i++){ float t=uTime-uRip[i].z; if(t>0.&&t<3.5){ vec2 q=vW.xz-uRip[i].xy; float l=length(q)+.001; float w=l-t*1.25;
    g+=q/l*cos(w*17.)*exp(-w*w*14.)*exp(-t*1.1)*.20; } }
  vec3 N=normalize(vec3(-g.x,1.,-g.y)); vec3 V=normalize(vW-cameraPosition); vec3 R=reflect(V,N); R.y=abs(R.y);
  float F=.10+.90*pow(1.-max(dot(-V,N),0.),2.6);
  vec3 deep=vec3(.010,.165,.190), shal=vec3(.085,.42,.44);
  vec3 body=mix(deep,shal,clamp(.45+g.x*3.+g.y*4.,0.,1.));
  vec3 refl=uSky; float best=1e5, hit=0.;
  for(int i=0;i<3;i++){ vec3 p=(uInv[i]*vec4(vW,1.)).xyz, r=(uInv[i]*vec4(R,0.)).xyz; float t=-p.z/r.z;
    if(t>0.&&t<best){ vec2 h=(p+r*t).xy; vec2 k=1.-smoothstep(uHalf[i]-.02,uHalf[i]+.02,abs(h)); float c=k.x*k.y;
      if(c>.01){ best=t; refl=mix(uSky,smp(i,h/(uHalf[i]*2.)+.5),c); hit=c; } } }
  vec3 col=mix(body,refl,clamp(F*1.25+.22*hit,0.,.94));
  vec3 L=normalize(vec3(.35,.62,-.7)); col+=vec3(1.,.93,.75)*pow(max(dot(R,L),0.),420.)*1.6;
  float al=(1.-smoothstep(uFade.x*.60,uFade.x,abs(vW.x)+sin(vW.z*2.+uTime*.4)*.06))*(1.-smoothstep(uFade.y*.45,uFade.y,vW.z))*smoothstep(-2.6,-.9,vW.z);
  gl_FragColor=vec4(col,al);
  #include <colorspace_fragment>
}`;

const PW = 3.2, PH = 2.75;

export default function PoolScene() {
  const wrap = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    let dead = false, dispose = () => {};
    const start = async () => {
      const THREE = await import("three");
      if (dead) return;
      let renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { return; }
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 800;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
      renderer.setClearColor(0, 0);
      const loader = new THREE.TextureLoader();
      const load = (n) => loader.loadAsync(`/img/${n}.webp`).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; });
      let tex;
      try { tex = await Promise.all(["pool", "garden", "courtyard", "night", "aerial"].map(load)); } catch { renderer.dispose(); return; }
      if (dead) { tex.forEach((t) => t.dispose()); renderer.dispose(); return; }
      const [pool, garden, courtyard, night, aerial] = tex;
      const cycle = [pool, night, aerial];

      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
      const crop = (t, w, h) => { const a = t.image.width / t.image.height, b = w / h; return a > b ? new THREE.Vector2(b / a, 1) : new THREE.Vector2(1, a / b); };
      const defs = [
        { t: pool, w: PW, h: PH, x: 0, z: 0, r: 0 },
        { t: garden, w: 1.4, h: 2.25, x: -2.28, z: 0.36, r: 0.56 },
        { t: courtyard, w: 1.4, h: 2.25, x: 2.28, z: 0.36, r: -0.56 },
      ];
      const mix = { value: 0 }, time = { value: 0 }, texB = { value: night }, cropB = { value: crop(night, PW, PH) };
      const geo = new THREE.PlaneGeometry(1, 1);
      const panels = defs.map((d, i) => {
        const c = crop(d.t, d.w, d.h);
        const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
          vertexShader: VERT, fragmentShader: PANEL, transparent: true, side: THREE.DoubleSide,
          uniforms: { uA: { value: d.t }, uB: i ? { value: d.t } : texB, uMix: i ? { value: 0 } : mix, uTime: time, uHalf: { value: new THREE.Vector2(d.w / 2, d.h / 2) }, uCropA: { value: c }, uCropB: i ? { value: c } : cropB },
        }));
        m.scale.set(d.w, d.h, 1);
        scene.add(m);
        return m;
      });
      const inv = defs.map(() => new THREE.Matrix4());
      const rip = Array.from({ length: 6 }, () => new THREE.Vector3(0, 0, -99));
      const water = new THREE.Mesh(new THREE.PlaneGeometry(16, 13), new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: WATER, transparent: true,
        uniforms: {
          uTime: time, uInv: { value: inv }, uHalf: { value: defs.map((d) => new THREE.Vector2(d.w / 2, d.h / 2)) },
          uCrop: { value: defs.map((d) => crop(d.t, d.w, d.h)) }, uCropB: cropB,
          u0: { value: pool }, u1: { value: garden }, u2: { value: courtyard }, uB: texB, uMix: mix,
          uRip: { value: rip }, uSky: { value: new THREE.Color("#cfe6e8") }, uFade: { value: new THREE.Vector2(3.7, 5.4) },
        },
      }));
      // Drawn first and written to depth, so anything below the surface is hidden by the water
      water.rotation.x = -Math.PI / 2; water.position.z = 3.2; water.renderOrder = -1;
      scene.add(water);

      el.prepend(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      let dist = 9;
      const size = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        const tan = Math.tan((cam.fov * Math.PI) / 360);
        dist = Math.max(6.15 / (2 * tan * cam.aspect), 4.9 / (2 * tan));
        cam.updateProjectionMatrix();
      };
      size();

      const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
      let ri = 0, lastRip = 0, now = 0;
      const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
      const drop = (x, z) => { rip[ri].set(x, z, now); ri = (ri + 1) % 6; };
      const move = (e) => {
        const r = el.getBoundingClientRect();
        ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.y = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (now - lastRip > 0.22 || e.type === "pointerdown") {
          v2.set(ptr.x, -ptr.y); ray.setFromCamera(v2, cam);
          if (ray.ray.intersectPlane(ground, hit) && hit.z > -0.5) { lastRip = now; drop(hit.x, hit.z); }
        }
      };
      el.addEventListener("pointermove", move); el.addEventListener("pointerdown", move);

      let raf = 0, on = true, idx = 0, hold = 5, nextDrop = 1.2, prev = performance.now();
      const one = new THREE.Vector3(1, 1, 1);
      const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
      const frame = (ms) => {
        raf = 0;
        const dt = Math.max(0, Math.min((ms - prev) / 1000, 0.05)); prev = ms; now += dt; time.value = now;
        const sc = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
        const inn = still ? 1 : ease(now / 1.7);
        ptr.sx += (ptr.x - ptr.sx) * 0.05; ptr.sy += (ptr.y - ptr.sy) * 0.05;
        // The photographs surface from the water, then fold together as the page leaves
        panels.forEach((m, i) => {
          const d = defs[i], s = Math.sign(d.x), k = still ? 1 : ease((now - i * 0.14) / 1.6);
          const bob = still ? 0 : Math.sin(now * 0.8 + i * 1.9) * 0.018;
          m.position.set(d.x - s * sc * 0.35, d.h / 2 + 0.03 + bob - (1 - k) * (d.h + 0.2), d.z + Math.abs(s) * sc * 0.5);
          m.rotation.set(0, d.r - s * sc * 0.55 + (1 - k) * s * -0.9, 0);
          m.updateMatrixWorld();
          // Reflection rays need position and rotation undone, not the panel's scale
          inv[i].compose(m.position, m.quaternion, one).invert();
        });
        if (!still) {
          hold -= dt;
          if (hold <= 0) {
            mix.value = Math.min(1, mix.value + dt / 2.2);
            if (mix.value >= 1) {
              idx = (idx + 1) % cycle.length;
              const cur = cycle[idx], nx = cycle[(idx + 1) % cycle.length], cc = crop(cur, PW, PH);
              panels[0].material.uniforms.uA.value = cur; water.material.uniforms.u0.value = cur;
              panels[0].material.uniforms.uCropA.value.copy(cc); water.material.uniforms.uCrop.value[0].copy(cc);
              texB.value = nx; cropB.value.copy(crop(nx, PW, PH)); mix.value = 0; hold = 5;
            }
          }
          if (now > nextDrop) { drop((Math.random() - 0.5) * 5, 0.5 + Math.random() * 1.6); nextDrop = now + 1.6 + Math.random() * 2; }
        }
        cam.position.set(ptr.sx * 0.75, 2.5 + sc * 1.5 - ptr.sy * 0.22 + (1 - inn) * 0.7, dist);
        cam.lookAt(ptr.sx * 0.12, 0.78, 0);
        renderer.render(scene, cam);
        if (on && !still) raf = requestAnimationFrame(frame);
      };
      const wake = () => { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } };
      const ro = new ResizeObserver(() => { size(); wake(); }); ro.observe(el);
      let seen = true;
      const check = () => { on = seen && !document.hidden; if (on) wake(); };
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; check(); });
      io.observe(el);
      document.addEventListener("visibilitychange", check);
      el.classList.add("is-live");

      dispose = () => {
        cancelAnimationFrame(raf); on = false; io.disconnect(); ro.disconnect();
        document.removeEventListener("visibilitychange", check);
        el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", move);
        el.classList.remove("is-live");
        tex.forEach((t) => t.dispose()); geo.dispose(); water.geometry.dispose(); water.material.dispose(); panels.forEach((p) => p.material.dispose());
        renderer.dispose(); renderer.domElement.remove();
      };
    };
    start();
    return () => { dead = true; dispose(); };
  }, []);

  return (
    <div className="pool" ref={wrap}>
      <Image className="pool-poster" src="/img/pool.webp" alt="The thatched sunken bar standing in the hotel swimming pool" width={1440} height={811} priority />
    </div>
  );
}
