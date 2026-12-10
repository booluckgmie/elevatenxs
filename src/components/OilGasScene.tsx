import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Fixed full-screen background: a wireframe "hologram" of the oil & gas value chain.
 * Scroll moves the camera from upstream (offshore platform) through the subsea
 * pipeline and FPSO, onshore storage tanks, to the downstream refinery. Each stage
 * grows in as the camera approaches and fades out as it leaves, and the colour
 * shifts from teal to purple along the way.
 */

const STAGE_X = [0, 38, 74, 110]; // platform, subsea/FPSO, storage, refinery
const SHORE_X = 56;
const SEABED_Y = -12;
const TEAL = new THREE.Color("#14b8a6");
const PURPLE = new THREE.Color("#8b5cf6");
const FLAME = new THREE.Color("#fb923c");

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

type Stage = {
  group: THREE.Group;
  x: number;
  mats: { mat: THREE.Material & { color: THREE.Color; opacity: number }; base: number; line: boolean }[];
  flames: THREE.Mesh[];
};

const OilGasScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: page works without the background
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.25 : 1.5));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);

    const stages: Stage[] = STAGE_X.map((x) => {
      const group = new THREE.Group();
      group.position.x = x;
      scene.add(group);
      return { group, x, mats: [], flames: [] };
    });
    const allLineMats: THREE.LineBasicMaterial[] = [];
    const allFillMats: THREE.MeshBasicMaterial[] = [];

    /** wireframe part: faint fill + bright edges */
    const part = (s: Stage, geo: THREE.BufferGeometry, pos: [number, number, number], rot?: [number, number, number]) => {
      const fill = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
      const line = new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.85 });
      const mesh = new THREE.Mesh(geo, fill);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), line));
      mesh.position.set(...pos);
      if (rot) mesh.rotation.set(...rot);
      s.group.add(mesh);
      s.mats.push({ mat: fill, base: 0.16, line: false }, { mat: line, base: 0.85, line: true });
      allFillMats.push(fill);
      allLineMats.push(line);
      return mesh;
    };
    const flame = (s: Stage, pos: [number, number, number], size: number) => {
      const m = new THREE.Mesh(
        new THREE.ConeGeometry(size * 0.5, size * 2, 8),
        new THREE.MeshBasicMaterial({ color: FLAME, transparent: true, opacity: 0.85, depthWrite: false }),
      );
      m.position.set(...pos);
      s.group.add(m);
      s.flames.push(m);
    };
    const cyl = (r1: number, r2: number, h: number, seg = 16) => new THREE.CylinderGeometry(r1, r2, h, seg, 1);
    const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

    /** beam between two points */
    const beam = (s: Stage, a: THREE.Vector3, b: THREE.Vector3, r = 0.25) => {
      const len = a.distanceTo(b);
      const m = part(s, cyl(r, r, len, 6), [0, 0, 0]);
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    };

    // ---- Stage 0: offshore platform (jacket, decks, derrick, crane, helideck, flare boom)
    {
      const s = stages[0];
      const top = 13, bot = SEABED_Y;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      const topPts = corners.map(([cx, cz]) => new THREE.Vector3(cx * 4, top, cz * 4));
      const botPts = corners.map(([cx, cz]) => new THREE.Vector3(cx * 7.5, bot, cz * 7.5));
      topPts.forEach((t, i) => beam(s, botPts[i], t, 0.5));
      // horizontal frames + X bracing in three bays
      const ys = [bot, -6, 0, top];
      const at = (i: number, y: number) => {
        const k = (y - bot) / (top - bot);
        return new THREE.Vector3().lerpVectors(botPts[i], topPts[i], k).setY(y);
      };
      for (let b = 0; b < ys.length; b++) {
        for (let i = 0; i < 4; i++) {
          const n = (i + 1) % 4;
          if (b > 0) beam(s, at(i, ys[b]), at(n, ys[b]), 0.18);
          if (b < ys.length - 1) beam(s, at(i, ys[b]), at(n, ys[b + 1]), 0.14);
        }
      }
      part(s, box(13, 1.6, 13), [0, 14, 0]);
      part(s, box(9, 2.4, 9), [0, 16.2, 0]);
      part(s, cyl(0.6, 3, 16, 4), [0, 25.4, 0], [0, Math.PI / 4, 0]); // derrick
      part(s, box(1.4, 1.4, 1.4), [0, 34.2, 0]);
      part(s, box(1.2, 1.2, 9), [6.5, 18, 0], [0, 0, 0]); // crane arm
      part(s, cyl(3, 3, 0.4, 24), [-8.5, 16, 6.5]); // helideck
      part(s, cyl(0.3, 0.3, 4, 6), [-8.5, 14.2, 6.5]);
      beam(s, new THREE.Vector3(-4, 14.5, -5), new THREE.Vector3(-4, 23, -17), 0.3); // flare boom
      flame(s, [-4, 25, -17], 1.1);
    }

    // ---- Stage 1: FPSO + subsea tree / manifold
    {
      const s = stages[1];
      part(s, box(26, 4, 6), [0, 0.2, -10]);
      part(s, box(5, 5, 5), [-9, 4.2, -10]); // accommodation
      for (let i = 0; i < 4; i++) part(s, cyl(1.2, 1.2, 1.4, 12), [-2 + i * 4.5, 2.9, -10]);
      part(s, cyl(0.4, 0.4, 7, 8), [11.5, 5.5, -10]);
      flame(s, [11.5, 9.6, -10], 0.7);
      // subsea manifold & trees on seabed
      part(s, box(6, 1.6, 4), [0, SEABED_Y + 1, 4]);
      for (let i = -1; i <= 1; i++) {
        part(s, cyl(0.7, 0.7, 2.6, 8), [i * 4.5, SEABED_Y + 1.5, 9]);
        part(s, box(1.4, 0.5, 1.4), [i * 4.5, SEABED_Y + 3.1, 9]);
      }
    }

    // ---- Stage 2: onshore storage terminal
    {
      const s = stages[2];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 2; j++) {
          const x = -10 + i * 10, z = -6 + j * 12;
          part(s, cyl(4, 4, 7, 20), [x, 3.5, z]);
          part(s, cyl(4.1, 4.1, 0.3, 20), [x, 6.4 - j * 0.9, z]); // floating roof
        }
      }
      part(s, box(34, 0.5, 1.2), [0, 0.6, 0]); // manifold
      part(s, cyl(2.2, 2.2, 4.4, 16), [-14, 2.2, 14]);
      part(s, new THREE.SphereGeometry(3.4, 14, 10), [8, 4, 16]); // LPG sphere
      part(s, new THREE.SphereGeometry(3.4, 14, 10), [16, 4, 16]);
    }

    // ---- Stage 3: refinery
    {
      const s = stages[3];
      [[-9, 24, 2.4], [-1, 19, 2], [6, 14, 1.7]].forEach(([x, h, r]) => {
        part(s, cyl(r, r, h, 18), [x, h / 2, 0]);
        for (let k = 1; k < 5; k++) part(s, cyl(r + 0.25, r + 0.25, 0.35, 18), [x, (h * k) / 5, 0]);
        part(s, new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), [x, h, 0]);
      });
      part(s, box(7, 8, 6), [14, 4, -4]); // furnace
      part(s, cyl(1, 1.4, 12, 8), [14, 14, -4]);
      part(s, box(34, 0.8, 1.2), [0, 5, 8]); // pipe rack
      [-14, -4, 6, 16].forEach((x) => part(s, box(0.6, 5, 0.6), [x, 2.5, 8]));
      part(s, cyl(0.35, 0.35, 30, 6), [-18, 15, -8]); // flare stack
      flame(s, [-18, 31.6, -8], 1.2);
      part(s, cyl(3, 3, 5, 18), [18, 2.5, 10]);
    }

    // ---- sea + land + grid
    const seaGeo = new THREE.PlaneGeometry(190, 120, 70, 40);
    seaGeo.rotateX(-Math.PI / 2);
    const seaBase = seaGeo.attributes.position.array.slice() as Float32Array;
    const seaMat = new THREE.MeshBasicMaterial({ color: TEAL, wireframe: true, transparent: true, opacity: 0.24 });
    const sea = new THREE.Mesh(seaGeo, seaMat);
    sea.position.set(SHORE_X - 95, 0, 0);
    scene.add(sea);
    const landMat = new THREE.LineBasicMaterial({ color: PURPLE, transparent: true, opacity: 0.3 });
    const land = new THREE.GridHelper(200, 50, PURPLE, PURPLE);
    (land.material as THREE.Material).dispose();
    land.material = landMat;
    land.scale.set(1, 1, 0.6);
    land.position.set(SHORE_X + 100, 0, 0);
    scene.add(land);

    // ---- continuous pipeline: platform base -> seabed -> shore -> tanks -> refinery
    const curve = new THREE.CatmullRomCurve3(
      [
        [0, 13, 0], [0, 0, 0], [0, SEABED_Y + 1, 0], [20, SEABED_Y + 1, 2], [38, SEABED_Y + 1, 4], [SHORE_X - 6, SEABED_Y + 2, 2],
        [SHORE_X + 2, 0.8, 0], [74, 0.8, 0], [90, 0.8, 0], [100, 5.2, 8], [118, 5.2, 8],
      ].map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      false, "catmullrom", 0.2,
    );
    const pipeMat = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.6, wireframe: true });
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 260, 0.32, 6, false), pipeMat));

    const N = small ? 40 : 90;
    const dotGeo = new THREE.SphereGeometry(0.55, 8, 6);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    const dots = new THREE.InstancedMesh(dotGeo, dotMat, N);
    scene.add(dots);
    const dummy = new THREE.Object3D();
    const tmpC = new THREE.Color();

    // ---- scroll + resize
    let target = 0, prog = 0, w = 1, h = 1;
    const readScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // desktop: push the scene to the right so it sits beside the left-aligned copy
      if (w >= 1024) camera.setViewOffset(w, h, -w * 0.16, 0, w, h); else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      readScroll();
    };
    resize();
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", resize);

    // ---- theme: stronger lines on light backgrounds
    let light = !document.documentElement.classList.contains("dark");
    const mo = new MutationObserver(() => { light = !document.documentElement.classList.contains("dark"); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const lookAt = new THREE.Vector3();
    const clock = new THREE.Clock();
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const time = reduced ? 0 : clock.elapsedTime;
      prog += (target - prog) * (1 - Math.exp(-dt * 4)); // eased follow
      const span = STAGE_X[3] - STAGE_X[0];
      const cx = STAGE_X[0] + prog * span;

      // camera orbits the point it is travelling along; swings wider/higher between stages
      const ang = -0.75 + prog * 1.5 + Math.sin(time * 0.15) * 0.05;
      const dist = (small ? 80 : 64) + Math.sin(prog * Math.PI * 3) * 6;
      const camY = 16 + 8 * Math.sin(prog * Math.PI * 2 - 0.6);
      camera.position.set(cx + Math.sin(ang) * dist, camY, Math.cos(ang) * dist);
      lookAt.set(cx, 6 + prog * 2, 0);
      camera.lookAt(lookAt);

      // colour shift teal -> purple along the chain
      tmpC.copy(TEAL).lerp(PURPLE, prog);
      const boost = light ? 1 : 1.15;
      allLineMats.forEach((m) => m.color.copy(tmpC));
      allFillMats.forEach((m) => m.color.copy(tmpC));
      pipeMat.color.copy(tmpC);
      seaMat.color.copy(tmpC);

      // stages transform: grow from the ground and fade by distance to the camera target
      for (const s of stages) {
        const prox = 1 - smooth(14, 40, Math.abs(s.x - cx));
        s.group.visible = prox > 0.01;
        if (!s.group.visible) continue;
        s.group.scale.set(0.55 + 0.45 * prox, 0.05 + 0.95 * prox, 0.55 + 0.45 * prox);
        s.group.rotation.y = (1 - prox) * (s.x < cx ? -0.6 : 0.6);
        for (const m of s.mats) m.mat.opacity = m.base * prox * (m.line ? boost : 1);
        s.flames.forEach((f, i) => {
          const fl = reduced ? 1 : 0.85 + 0.25 * Math.sin(time * 9 + i * 2) + 0.1 * Math.sin(time * 23 + i);
          f.scale.set(fl, fl * 1.2, fl);
        });
      }
      landMat.opacity = 0.3 * (0.6 + 0.4 * smooth(0.3, 0.7, prog)) * boost;

      // waves
      const pa = seaGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pa.count; i++) {
        const x = seaBase[i * 3], z = seaBase[i * 3 + 2];
        pa.setY(i, Math.sin(x * 0.18 + time * 0.9) * 0.5 + Math.cos(z * 0.22 + time * 0.7) * 0.4);
      }
      pa.needsUpdate = true;

      // flow dots: speed up while scrolling
      const flow = reduced ? 0 : time * 0.035 + prog * 0.6;
      for (let i = 0; i < N; i++) {
        const t = (i / N + flow) % 1;
        dummy.position.copy(curve.getPointAt(t));
        dummy.updateMatrix();
        dots.setMatrixAt(i, dummy.matrix);
        dots.setColorAt(i, tmpC.copy(TEAL).lerp(PURPLE, t));
      }
      dots.instanceMatrix.needsUpdate = true;
      if (dots.instanceColor) dots.instanceColor.needsUpdate = true;

      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", resize);
      mo.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none" />;
};

export default OilGasScene;
