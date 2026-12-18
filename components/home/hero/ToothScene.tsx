"use client";

/* ==================================================================
   TOOTH SCENE (the hero's Three.js scene)
   ------------------------------------------------------------------
   <ToothScene className="absolute inset-0" />

   The logo made solid: the tooth-N outline is extruded into a soft,
   pillowy porcelain tooth with the sage diagonal laid across its face.
   It turns slowly and leans toward the pointer while three labels take
   turns pointing at its parts (crown, enamel, root) with one plain
   sentence each: the practice's promise, "explains everything", shown
   rather than told. Scrolling turns it a full revolution and settles it.

   The labels are HTML pinned to 3D points (projected every frame), so
   they stay sharp and readable. Reduced motion: one still frame with
   all three labels showing. Off screen: no drawing. Unmount: all GPU
   memory freed.

   Sections in this file:
     1. CONTENT
     2. SCENE
   ================================================================== */

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { NTOOTH } from "@/components/ui/brand/Logo";
import { gsap, ScrollTrigger } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ------------------------------------------------------------------
   Each label points at a spot on the tooth (logo coordinates, 0-120)
   and sits on one side of it.
   ================================================================== */
const LABELS = [
  { name: "Crown", text: "The part you see. We check it for cracks, wear and decay.", at: [60, 22], side: "left" as const },
  { name: "Enamel", text: "The hard outer layer. Once it wears away, it can't grow back.", at: [86, 48], side: "right" as const },
  { name: "Root", text: "Holds the tooth in your jaw. We show it to you on your X-ray.", at: [48, 98], side: "left" as const },
];
const COLORS = { porcelain: "#f2f6f5", sage: "#5e9c82", teal: "#1d5c63" };

/* ==================================================================
   2. SCENE
   ================================================================== */
export default function ToothScene({ className = "" }: { className?: string }) {
  const mount = useRef<HTMLDivElement | null>(null);
  const pins = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(-1); // -1 = all (reduced motion)

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.prepend(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(32, 1, 1, 2000);
    camera.position.set(0, 0, 420);

    // the tooth: the logo outline, extruded and rounded
    const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${NTOOTH}"/></svg>`);
    const shapes = svg.paths[0].toShapes(true);
    const toothGeo = new THREE.ExtrudeGeometry(shapes, { depth: 30, bevelEnabled: true, bevelThickness: 14, bevelSize: 9, bevelSegments: 14, curveSegments: 64 });
    toothGeo.center();
    toothGeo.computeVertexNormals();
    const toothMat = new THREE.MeshPhysicalMaterial({ color: COLORS.porcelain, roughness: 0.3, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.25, sheen: 0.4, sheenColor: new THREE.Color("#cfe6df") });
    const tooth = new THREE.Mesh(toothGeo, toothMat);
    tooth.scale.set(1, -1, 1); // SVG y runs down

    // the sage diagonal: a rounded bar laid across the front face
    const a = new THREE.Vector2(38, 32);
    const b = new THREE.Vector2(80, 99);
    const len = a.distanceTo(b);
    const barGeo = new THREE.CapsuleGeometry(4.6, len, 10, 24);
    const barMat = new THREE.MeshPhysicalMaterial({ color: COLORS.sage, roughness: 0.45, clearcoat: 0.3 });
    const bar = new THREE.Mesh(barGeo, barMat);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const box = new THREE.Box3().setFromBufferAttribute(new THREE.BufferGeometry().setFromPoints(shapes[0].getPoints(64).map((p) => new THREE.Vector3(p.x, p.y, 0))).attributes.position as THREE.BufferAttribute);
    const centre = box.getCenter(new THREE.Vector3());
    const toLocal = (x: number, y: number, z = 0) => new THREE.Vector3(x - centre.x, -(y - centre.y), z);
    bar.position.copy(toLocal(mid.x, mid.y, 30));
    bar.rotation.z = -Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2;

    const group = new THREE.Group();
    group.add(tooth, bar);
    scene.add(group);

    // light: a soft key from the upper left, a sage rim behind
    const key = new THREE.DirectionalLight("#ffffff", 1.6);
    key.position.set(-200, 260, 300);
    const rim = new THREE.DirectionalLight("#9fcab4", 2.2);
    rim.position.set(260, -80, -260);
    scene.add(key, rim, new THREE.AmbientLight("#dfeeea", 0.35));

    // label anchors in the group's space
    const anchors = LABELS.map((l) => toLocal(l.at[0], l.at[1], 44));

    // size
    let shiftX = 0;
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 520 ? 470 : 350;
      shiftX = w < 520 ? 0 : -42;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // pointer lean
    const lean = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      lean.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      lean.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // scroll: one full, slow turn as the hero leaves
    const sc = { turn: 0 };
    let st: ScrollTrigger | undefined;
    if (!reduce) st = ScrollTrigger.create({ trigger: host, start: "top top", end: "bottom top", scrub: 0.8, onUpdate: (s) => (sc.turn = s.progress) });

    // labels take turns
    let cycle: gsap.core.Tween | undefined;
    let current = 0;
    if (!reduce) {
      setActive(0);
      cycle = gsap.to({}, { duration: 3.6, repeat: -1, onRepeat: () => setActive((current = (current + 1) % LABELS.length)) });
    }

    // intro: the tooth rises and turns into place
    group.scale.setScalar(0.001);
    gsap.to(group.scale, { x: 1, y: 1, z: 1, duration: reduce ? 0 : 1.6, ease: "expo.out", delay: 0.2 });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);
    const v = new THREE.Vector3();
    const draw = (time: number) => {
      if (!visible) return;
      const t = reduce ? 0 : time;
      group.rotation.y = Math.sin(t * 0.5) * 0.55 + lean.x * 0.25 + sc.turn * Math.PI * 2;
      group.rotation.x = Math.sin(t * 0.37) * 0.08 + lean.y * 0.12;
      group.position.y = Math.sin(t * 0.8) * 4;
      group.position.x = shiftX;
      renderer.render(scene, camera);
      // pin the labels to their 3D points
      group.updateMatrixWorld();
      const { clientWidth: w, clientHeight: h } = host;
      anchors.forEach((p, i) => {
        const el = pins.current[i];
        if (!el) return;
        v.copy(p).applyMatrix4(group.matrixWorld).project(camera);
        el.style.transform = `translate3d(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px, 0)`;
      });
    };
    if (reduce) {
      setTimeout(() => draw(0), 300);
      setTimeout(() => draw(0), 1500);
    } else gsap.ticker.add(draw);

    return () => {
      gsap.ticker.remove(draw);
      cycle?.kill();
      st?.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      [toothGeo, toothMat, barGeo, barMat, envTex, pmrem].forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={mount} className={className} aria-hidden="true">
      {LABELS.map((l, i) => {
        const on = active === -1 || active === i;
        return (
          <div key={l.name} ref={(el) => { pins.current[i] = el; }} className="pointer-events-none absolute left-0 top-0 will-change-transform">
            <span className={`absolute -left-2 -top-2 size-4 rounded-full bg-white transition-transform duration-500 ${on ? "scale-100" : "scale-50 opacity-60"}`} />
            <div
              className={`absolute top-0 hidden w-[min(15rem,42vw)] -translate-y-1/2 sm:block rounded-[14px] bg-white px-4 py-3 text-foreground transition-[opacity,transform] duration-700 ease-site ${
                l.side === "left" ? "right-6" : "left-6"
              } ${on ? "translate-x-0 opacity-100" : `${l.side === "left" ? "translate-x-3" : "-translate-x-3"} opacity-0`}`}
            >
              <p className="f-head text-[18px] font-semibold leading-tight text-brand">{l.name}</p>
              <p className="mt-1 text-[14px] leading-snug">{l.text}</p>
            </div>
          </div>
        );
      })}
      {/* phones: the active label as a caption under the tooth */}
      <div className="absolute inset-x-2 bottom-0 sm:hidden" aria-hidden="true">
        {LABELS.map((l, i) => (
          <div key={l.name} className={`absolute inset-x-0 bottom-0 rounded-[14px] bg-white px-4 py-3 text-foreground transition-opacity duration-500 ${active === i || (active === -1 && i === 0) ? "opacity-100" : "opacity-0"}`}>
            <p className="f-head text-[17px] font-semibold text-brand">{l.name}</p>
            <p className="mt-0.5 text-[14px] leading-snug">{l.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
