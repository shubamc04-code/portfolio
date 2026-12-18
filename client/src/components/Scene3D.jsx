import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "../lib/gsap";

const BRAND = 0x3b82f6;
const VIOLET = 0x8b5cf6;
const SKY = 0x93c5fd;

// One fixed WebGL canvas behind the whole page. A glowing crystal with
// orbiting rings follows the cursor, and GSAP ScrollTrigger moves it from
// side to side as you scroll through the sections.
export default function Scene3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the page still works without the 3D layer
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 8;

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const lightA = new THREE.PointLight(BRAND, 90, 30);
    lightA.position.set(4, 3, 5);
    const lightB = new THREE.PointLight(VIOLET, 90, 30);
    lightB.position.set(-4, -3, 4);
    scene.add(lightA, lightB);

    // ---- the crystal + rings --------------------------------------------
    const obj = new THREE.Group();
    scene.add(obj);

    const coreGeo = new THREE.IcosahedronGeometry(1.25, 1);
    const core = new THREE.Mesh(
      coreGeo,
      new THREE.MeshStandardMaterial({
        color: 0x1d4ed8,
        emissive: BRAND,
        emissiveIntensity: 0.35,
        metalness: 0.5,
        roughness: 0.3,
        flatShading: true,
      }),
    );
    const wire = new THREE.Mesh(
      coreGeo,
      new THREE.MeshBasicMaterial({
        color: SKY,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      }),
    );
    wire.scale.setScalar(1.03);
    core.add(wire);
    obj.add(core);

    const rings = [];
    const addRing = (radius, color, tiltX, tiltY, speed, satGeo) => {
      const tilt = new THREE.Group();
      tilt.rotation.set(tiltX, tiltY, 0);
      const spin = new THREE.Group();
      tilt.add(spin);
      spin.add(
        new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.012, 12, 180),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7 }),
        ),
      );
      const sat = new THREE.Mesh(
        satGeo,
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.6,
          flatShading: true,
        }),
      );
      sat.position.x = radius;
      spin.add(sat);
      obj.add(tilt);
      rings.push({ spin, sat, speed });
    };
    addRing(2.1, SKY, 1.2, 0.2, 0.5, new THREE.OctahedronGeometry(0.15));
    addRing(2.65, VIOLET, 0.35, 0.9, -0.38, new THREE.BoxGeometry(0.2, 0.2, 0.2));
    addRing(3.2, BRAND, 1.75, -0.6, 0.27, new THREE.TetrahedronGeometry(0.17));

    // ---- star dust --------------------------------------------------------
    const COUNT = window.innerWidth < 768 ? 350 : 800;
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 4 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: SKY,
        size: 0.035,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true,
        depthWrite: false,
      }),
    );
    scene.add(dust);

    // ---- animated state (GSAP writes to these, the render loop reads) ------
    const st = { fx: 0.74, fy: 0.5, scale: 1.6, ry: 0, op: 1 }; // scroll driven
    const intro = { k: reduce ? 1 : 0, spin: reduce ? 0 : Math.PI * 2 };
    const jelly = { k: 1 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const frame = (time = 0) => {
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const mobile = window.innerWidth < 768;
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const halfW = halfH * camera.aspect;
      const fx = mobile ? 0.5 : st.fx;
      obj.position.set(
        (fx - 0.5) * 2 * halfW + pointer.x * 0.25,
        (0.5 - st.fy) * 2 * halfH - pointer.y * 0.2,
        0,
      );
      obj.scale.setScalar(st.scale * intro.k * (mobile ? 0.55 : 1));
      obj.rotation.set(pointer.y * 0.3, pointer.x * 0.5 + st.ry + intro.spin, 0);

      core.rotation.y = time * 0.2;
      core.rotation.x = time * 0.11;
      core.scale.setScalar(jelly.k);
      rings.forEach((r) => {
        r.spin.rotation.z = time * r.speed;
        r.sat.rotation.x = time * 1.2;
        r.sat.rotation.y = time * 0.8;
      });
      dust.rotation.y = time * 0.02 + st.ry * 0.12;
      dust.rotation.x = pointer.y * 0.05;

      mount.style.opacity = String(st.op * (mobile ? 0.5 : 1));
      renderer.render(scene, camera);
    };

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    // Cute bit: hovering any tilt-card makes the crystal wobble like jelly.
    const onPointerOver = (e) => {
      if (reduce || !e.target.closest?.("[data-tilt]")) return;
      gsap.fromTo(
        jelly,
        { k: 1.14 },
        { k: 1, duration: 0.9, ease: "elastic.out(1, 0.35)", overwrite: true },
      );
    };
    const onResize = () => {
      resize();
      if (reduce) frame();
    };

    resize();
    window.addEventListener("resize", onResize);

    let ctx;
    if (reduce) {
      frame(); // single still frame
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerover", onPointerOver, { passive: true });
      gsap.ticker.add(frame);

      ctx = gsap.context(() => {
        gsap.to(intro, { k: 1, duration: 1.8, delay: 0.25, ease: "elastic.out(1, 0.55)" });
        gsap.to(intro, { spin: 0, duration: 2.4, delay: 0.25, ease: "power3.out" });

        // hero -> about -> skills -> projects -> contact
        const tl = gsap.timeline({
          defaults: { ease: "power1.inOut", duration: 1 },
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        });
        tl.to(st, { fx: 0.13, fy: 0.5, scale: 0.8, ry: Math.PI * 1.1, op: 0.6 })
          .to(st, { fx: 0.88, fy: 0.45, scale: 0.65, ry: Math.PI * 2.2, op: 0.45 })
          .to(st, { fx: 0.12, fy: 0.55, scale: 0.6, ry: Math.PI * 3.2, op: 0.4 })
          .to(st, { fx: 0.5, fy: 0.5, scale: 0.45, ry: Math.PI * 4.2, op: 0.25 });
      }, mount);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      gsap.ticker.remove(frame);
      gsap.killTweensOf([jelly, intro]);
      ctx?.revert();
      scene.traverse((o) => {
        o.geometry?.dispose();
        const m = o.material;
        if (m) (Array.isArray(m) ? m : [m]).forEach((x) => x.dispose());
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
