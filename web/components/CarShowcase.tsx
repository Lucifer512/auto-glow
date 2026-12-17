"use client";
import { useEffect, useRef } from "react";

/* Procedural car (no downloaded model): extruded side silhouette + cabin + wheels, covered in
   foam bubbles sampled from its surface. Scroll turns the car and a red wash line removes the foam. */
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => { v = clamp(v); return v * v * (3 - 2 * v); };

export default function CarShowcase() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const meter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let dead = false, cleanup = () => {};
    (async () => {
      const T = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const { MeshSurfaceSampler } = await import("three/examples/jsm/math/MeshSurfaceSampler.js");
      const cv = canvas.current, st = stage.current, w = wrap.current;
      if (dead || !cv || !st || !w) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mobile = innerWidth < 800;

      let r: InstanceType<typeof T.WebGLRenderer>;
      try { r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch { st.dataset.nogl = "1"; return; }
      r.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
      r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
      const scene = new T.Scene();
      const pm = new T.PMREMGenerator(r);
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.9;
      const cam = new T.PerspectiveCamera(34, 1, 0.1, 60);
      cam.position.set(0, 1.5, 7.4); cam.lookAt(0, 0.62, 0);

      scene.add(new T.DirectionalLight(0xffffff, 2.2).translateX(3).translateY(5).translateZ(3));
      const red = new T.PointLight(0x00e5ff, 60, 14); red.position.set(-3.5, 1.4, -3.5); scene.add(red);
      const cool = new T.PointLight(0xaec6ff, 25, 14); cool.position.set(4, 1.2, 3.5); scene.add(cool);

      const car = new T.Group(); scene.add(car);
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { MeshoptDecoder } = await import("three/examples/jsm/libs/meshopt_decoder.module.js");
      const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
      let gltf;
      try { gltf = await loader.loadAsync("/models/car.glb"); } catch { st.dataset.nogl = "1"; return; }
      if (dead) return;
      car.add(gltf.scene);
      // The source asset carries a logo on the license plate; blank it out.
      const shells: InstanceType<typeof T.Mesh>[] = [];
      gltf.scene.traverse(o => {
        const m = o as InstanceType<typeof T.Mesh>;
        if (!m.isMesh) return;
        const mat = m.material as InstanceType<typeof T.MeshStandardMaterial>;
        if (mat.name === "License") { mat.map = null; mat.color.set(0xf2f2f2); mat.needsUpdate = true; }
        if (/Pearl|Graphite/.test(mat.name)) { m.visible = false; return; } // unused colour variants
        const mp = mat as InstanceType<typeof T.MeshPhysicalMaterial>;
        if (mp.clearcoat > 0 || mp.transmission > 0) shells.push(m); // body paint and glass
      });
      car.updateMatrixWorld(true);

      // soft contact shadow + dark floor
      const sh = document.createElement("canvas"); sh.width = sh.height = 128;
      const sx = sh.getContext("2d")!; const gr = sx.createRadialGradient(64, 64, 6, 64, 64, 64);
      gr.addColorStop(0, "rgba(0,0,0,.95)"); gr.addColorStop(1, "rgba(0,0,0,0)"); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
      const shadow = new T.Mesh(new T.PlaneGeometry(6.4, 3.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sh), transparent: true, depthWrite: false }));
      shadow.rotation.x = -Math.PI / 2; shadow.rotation.z = Math.PI / 2; shadow.position.set(0, 0.005, 0.2); car.add(shadow);
      const fl = document.createElement("canvas"); fl.width = fl.height = 256;
      const fx = fl.getContext("2d")!; const fg = fx.createRadialGradient(128, 128, 0, 128, 128, 128);
      fg.addColorStop(0, "rgba(0,150,175,.4)"); fg.addColorStop(0.45, "rgba(0,48,56,.45)"); fg.addColorStop(1, "rgba(10,10,10,0)");
      fx.fillStyle = fg; fx.fillRect(0, 0, 256, 256);
      const floor = new T.Mesh(new T.CircleGeometry(9, 64), new T.MeshBasicMaterial({ map: new T.CanvasTexture(fl), transparent: true, depthWrite: false }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -0.002; scene.add(floor);

      // foam: small bubbles sampled on the paint and glass
      const N = mobile ? 3500 : 7500;
      const foam = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ color: 0xf6f8fa, roughness: 0.9, emissive: 0x2a2e34 }), N);
      car.add(foam); foam.frustumCulled = false;
      const pos = Array.from({ length: N }, () => new T.Vector3());
      const rad = new Float32Array(N), rnd = new Float32Array(N);
      const weights = shells.map(m => m.geometry.attributes.position.count); const wsum = weights.reduce((x, y) => x + y, 0);
      const samplers = shells.map(m => new MeshSurfaceSampler(m).build());
      const v = new T.Vector3(), nrm = new T.Vector3();
      let i = 0;
      shells.forEach((m, k) => {
        const n = k === shells.length - 1 ? N - i : Math.round((weights[k] / wsum) * N);
        for (let j = 0; j < n && i < N; j++, i++) {
          samplers[k].sample(v, nrm);
          pos[i].copy(v).applyMatrix4(m.matrixWorld).addScaledVector(nrm.transformDirection(m.matrixWorld), 0.012);
          rad[i] = 0.022 + Math.random() * 0.03; rnd[i] = Math.random();
        }
      });

      const dummy = new T.Object3D();
      let target = reduce ? 0.85 : 0, cur = target, last = -1;
      const readP = () => { const rc = w.getBoundingClientRect(); return clamp(-rc.top / (w.offsetHeight - innerHeight)); };
      const draw = (p: number) => {
        car.rotation.y = 0.55 + p * 3.5;
        const front = 2.7 - smooth((p - 0.1) / 0.72) * 5.3;
        let left = 0;
        for (let q = 0; q < N; q++) {
          const k = smooth((pos[q].z - front) / 0.45 + rnd[q] * 0.3 - 0.08);
          left += 1 - k;
          dummy.position.copy(pos[q]); dummy.position.y -= k * 0.14 * rnd[q];
          dummy.scale.setScalar(Math.max(rad[q] * (1 - k), 0.0001)); dummy.updateMatrix(); foam.setMatrixAt(q, dummy.matrix);
        }
        foam.instanceMatrix.needsUpdate = true;
        st.dataset.step = p < 0.34 ? "0" : p < 0.68 ? "1" : "2";
        if (meter.current) meter.current.textContent = String(Math.round((left / N) * 100));
      };
      const size = () => { const W = st.clientWidth, H = st.clientHeight; r.setSize(W, H, false); cam.aspect = W / H; cam.position.set(0, 1.55, W / H < 0.9 ? 13 : W / H < 1.4 ? 9 : 7.8); cam.lookAt(0, W / H < 0.9 ? 1.7 : 0.5, 0); cam.updateProjectionMatrix(); car.position.x = W / H > 1.4 ? 1.1 : 0; last = -1; };
      new ResizeObserver(size).observe(st); size();
      st.dataset.ready = "1";

      let raf = 0, vis = true;
      const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; });
      io.observe(st);
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!vis) return;
        if (!reduce) { target = readP(); cur += (target - cur) * 0.12; }
        if (Math.abs(cur - last) > 0.0003 || last < 0) { draw(cur); last = cur; }
        red.intensity = 35 + Math.sin(performance.now() / 700) * 8;
        r.render(scene, cam);
      };
      loop();
      cleanup = () => { cancelAnimationFrame(raf); io.disconnect(); r.dispose(); };
    })();
    return () => { dead = true; cleanup(); };
  }, []);

  return (
    <section className="car" ref={wrap} aria-labelledby="car-h">
      <div className="car-stage" ref={stage} data-step="0">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="wrap car-ui">
          <p className="label">Foam to gloss</p>
          <h2 id="car-h">Every panel,<br /><span>by hand.</span></h2>
          <ol className="car-steps">
            <li><b>01</b> Snow foam lifts the road film</li>
            <li><b>02</b> Hand wash, no brushes</li>
            <li><b>03</b> Sealant locks in the gloss</li>
          </ol>
          <p className="car-meter"><span ref={meter}>100</span><i>% foam left</i></p>
        </div>
        <p className="car-hint">Scroll to wash it</p>
      </div>
    </section>
  );
}
