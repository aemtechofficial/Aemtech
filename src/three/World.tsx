import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PROJECTS, type Project } from "@/data";
import { store, STAGE_DEPTH as D } from "@/store";

const GOLD = "#f5c542";
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function useMobile() {
  return useThree((s) => s.size.width < 900);
}

/* ---------- Shared material helpers ---------- */
const Gold = ({ rough = 0.22 }: { rough?: number }) => (
  <meshStandardMaterial color={GOLD} metalness={1} roughness={rough} envMapIntensity={1.7} />
);
const Obsidian = () => (
  <meshPhysicalMaterial
    color="#0c0c0c"
    metalness={0.95}
    roughness={0.12}
    clearcoat={1}
    clearcoatRoughness={0.1}
    envMapIntensity={1.4}
  />
);

/* ---------- Stage wrapper: positions content at its depth, handles mobile ---------- */
function Stage({
  index,
  x,
  y = 0,
  children,
  mobileScale = 0.55,
}: {
  index: number;
  x: number;
  y?: number;
  children: React.ReactNode;
  mobileScale?: number;
}) {
  const mobile = useMobile();
  return (
    <group
      position={[mobile ? 0 : x, mobile ? 2.3 : y, -index * D]}
      scale={mobile ? mobileScale : 1}
    >
      {children}
    </group>
  );
}

/* ---------- Camera rig: scroll -> flight path ---------- */
export function Rig() {
  const { camera } = useThree();
  const smooth = useRef(0);
  const els = useRef<HTMLElement[]>([]);
  const tick = useRef(0);

  useFrame((state, dt) => {
    if (tick.current++ % 90 === 0) {
      els.current = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    }
    const list = els.current;
    const sy = window.scrollY;
    const probe = sy + window.innerHeight * 0.45;
    let stage = 0;
    if (list.length) {
      const tops = list.map((e) => e.getBoundingClientRect().top + sy);
      let i = 0;
      for (let k = 0; k < tops.length; k++) if (tops[k] <= probe) i = k;
      const next = i + 1 < tops.length ? tops[i + 1] : tops[i] + list[i].offsetHeight;
      const f = clamp((probe - tops[i]) / Math.max(1, next - tops[i]), 0, 1);
      if (i + 1 < tops.length) {
        // dwell near the stage object for most of the section, then fly to the next one
        const u = clamp((f - 0.5) / 0.5, 0, 1);
        const ease = u * u * (3 - 2 * u);
        stage = i + 0.06 * f + 0.94 * ease;
      } else {
        stage = i + f * 0.08;
      }
    }
    const prev = smooth.current;
    smooth.current += (stage - smooth.current) * (1 - Math.exp(-dt * 3.2));
    store.scrollStage = smooth.current;
    const vel = (smooth.current - prev) / Math.max(dt, 0.001);
    store.scrollVel = lerp(store.scrollVel, vel, 1 - Math.exp(-dt * 8));

    const m = store.mouse;
    const z = 9 - smooth.current * D;
    const tx = m.x * 0.7;
    const ty = m.y * 0.45;
    camera.position.x = lerp(camera.position.x, tx, 0.05);
    camera.position.y = lerp(camera.position.y, ty, 0.05);
    camera.position.z = z;
    camera.lookAt(camera.position.x * 0.4, camera.position.y * 0.4, z - 20);
    camera.rotateZ(Math.sin(smooth.current * 1.7) * 0.035 - m.x * 0.015);

    const cam = camera as THREE.PerspectiveCamera;
    const target = 50 + clamp(Math.abs(store.scrollVel) * 40, 0, 16);
    if (Math.abs(cam.fov - target) > 0.05) {
      cam.fov = lerp(cam.fov, target, 1 - Math.exp(-dt * 5));
      cam.updateProjectionMatrix();
    }
    void state;
  });
  return null;
}

/* ---------- Starfield ---------- */
export function Stars() {
  const mobile = useMobile();
  const count = mobile ? 1400 : 3200;
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color("#ffffff");
    const c2 = new THREE.Color(GOLD);
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() * 2 - 1) * 30;
      pos[i * 3 + 1] = (Math.random() * 2 - 1) * 18;
      pos[i * 3 + 2] = 14 - Math.random() * (5 * D + 50);
      tmp.copy(c1).lerp(c2, Math.random() < 0.45 ? Math.random() : 0);
      tmp.multiplyScalar(0.5 + Math.random() * 0.5);
      col.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);
  const ref = useRef<THREE.Points>(null!);
  useFrame((s) => {
    ref.current.rotation.z = s.clock.elapsedTime * 0.006;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.075} vertexColors transparent opacity={0.9} depthWrite={false} sizeAttenuation />
    </points>
  );
}

/* ---------- Portal gates between stages ---------- */
export function Gates() {
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    refs.current.forEach((g, i) => {
      if (!g) return;
      g.rotation.z = t * 0.1 * (i % 2 ? 1 : -1) + i;
    });
  });
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <group
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={[0, 0, -(i + 0.5) * D]}
        >
          <mesh>
            <torusGeometry args={[7.5, 0.025, 8, 160]} />
            <meshBasicMaterial color={GOLD} transparent opacity={0.35} toneMapped={false} />
          </mesh>
          <mesh>
            <torusGeometry args={[8.4, 0.012, 6, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 8]}>
            <torusGeometry args={[9.4, 0.012, 4, 6]} />
            <meshBasicMaterial color={GOLD} transparent opacity={0.12} />
          </mesh>
        </group>
      ))}
    </>
  );
}

/* ---------- Stage 0: Hero core ---------- */
function HeroCore() {
  const g = useRef<THREE.Group>(null!);
  const inner = useRef<THREE.Group>(null!);
  const knot = useRef<THREE.Mesh>(null!);
  const wire = useRef<THREE.Mesh>(null!);
  const rings = useRef<(THREE.Group | null)[]>([]);

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    knot.current.rotation.x = t * 0.22;
    knot.current.rotation.y = t * 0.32;
    wire.current.rotation.y = -t * 0.12;
    wire.current.rotation.x = t * 0.07;
    g.current.rotation.y = lerp(g.current.rotation.y, store.mouse.x * 0.6, 0.05);
    g.current.rotation.x = lerp(g.current.rotation.x, -store.mouse.y * 0.35, 0.05);
    inner.current.position.y = Math.sin(t * 0.9) * 0.18;
    rings.current.forEach((r, i) => {
      if (!r) return;
      r.rotation.z = t * (0.35 + i * 0.18) * (i % 2 ? -1 : 1);
    });
  });

  return (
    <Stage index={0} x={3.6} mobileScale={0.5}>
      <group ref={g}>
        <group ref={inner}>
          <mesh ref={knot}>
            <torusKnotGeometry args={[1.05, 0.36, 260, 40, 2, 3]} />
            <Gold rough={0.18} />
          </mesh>
          <mesh ref={wire}>
            <icosahedronGeometry args={[2.1, 1]} />
            <meshBasicMaterial color={GOLD} wireframe transparent opacity={0.22} />
          </mesh>
          {[0, 1, 2].map((i) => (
            <group key={i} rotation={[i * 1.05 + 0.4, i * 0.7, 0]}>
              <group
                ref={(el) => {
                  rings.current[i] = el;
                }}
              >
                <mesh>
                  <torusGeometry args={[2.5 + i * 0.35, 0.012, 8, 160]} />
                  <meshBasicMaterial color={i === 1 ? "#ffffff" : GOLD} transparent opacity={0.7} />
                </mesh>
                <mesh position={[2.5 + i * 0.35, 0, 0]}>
                  <sphereGeometry args={[0.09 + i * 0.02, 16, 16]} />
                  <meshBasicMaterial color={GOLD} toneMapped={false} />
                </mesh>
              </group>
            </group>
          ))}
        </group>
        <pointLight color={GOLD} intensity={40} distance={14} position={[0, 0, 3]} />
      </group>
    </Stage>
  );
}

/* ---------- Stage 1: Services cluster ---------- */
function ServiceShape({ i, r, total }: { i: number; r: number; total: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const a = (i / total) * Math.PI * 2;
  const baseY = Math.sin(i * 1.7) * 1.3;
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    ref.current.rotation.x = t * (0.3 + (i % 3) * 0.12);
    ref.current.rotation.y = t * (0.4 + (i % 4) * 0.1);
    ref.current.position.y = baseY + Math.sin(t * 0.8 + i) * 0.25;
  });
  const kind = i % 7;
  const mat = i % 3 === 0 ? <Obsidian /> : i % 3 === 1 ? <Gold /> : (
    <meshBasicMaterial color={GOLD} wireframe transparent opacity={0.7} />
  );
  return (
    <mesh ref={ref} position={[Math.cos(a) * r, baseY, Math.sin(a) * r]}>
      {kind === 0 && <boxGeometry args={[0.8, 0.8, 0.8]} />}
      {kind === 1 && <octahedronGeometry args={[0.6]} />}
      {kind === 2 && <torusGeometry args={[0.45, 0.17, 16, 40]} />}
      {kind === 3 && <dodecahedronGeometry args={[0.55]} />}
      {kind === 4 && <coneGeometry args={[0.5, 1, 5]} />}
      {kind === 5 && <icosahedronGeometry args={[0.55, 0]} />}
      {kind === 6 && <torusKnotGeometry args={[0.38, 0.13, 80, 12]} />}
      {mat}
    </mesh>
  );
}

function ServiceCluster() {
  const g = useRef<THREE.Group>(null!);
  const core = useRef<THREE.Mesh>(null!);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    g.current.rotation.y = t * 0.16 + store.scrollStage * 0.9;
    g.current.rotation.x = lerp(g.current.rotation.x, -store.mouse.y * 0.2, 0.05);
    core.current.scale.setScalar(1 + Math.sin(t * 2) * 0.06);
  });
  return (
    <Stage index={1} x={-4.8} mobileScale={0.5}>
      <group ref={g} rotation={[0.25, 0, 0.1]} scale={0.8}>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.7, 2]} />
          <meshBasicMaterial color="#ffe08a" toneMapped={false} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.1, 1]} />
          <meshBasicMaterial color={GOLD} wireframe transparent opacity={0.35} />
        </mesh>
        {Array.from({ length: 11 }).map((_, i) => (
          <ServiceShape key={i} i={i} r={3} total={11} />
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3, 0.01, 6, 120]} />
          <meshBasicMaterial color="#fff" transparent opacity={0.25} />
        </mesh>
      </group>
      <pointLight color="#ffe08a" intensity={30} distance={12} />
    </Stage>
  );
}

/* ---------- Stage 2: Work carousel (canvas-textured frames) ---------- */
function drawLogoBadge(x: CanvasRenderingContext2D, p: Project, logo: HTMLImageElement | null) {
  // prominent logo badge centered on the thumbnail, like the old big cards
  const cx = 256;
  const cy = 208;
  let sw = 0, sh = 0, sx = 0, sy = 0;
  if (logo && logo.naturalWidth > 0) {
    if (p.logoCrop) {
      sx = p.logoCrop[0] * logo.naturalWidth;
      sy = p.logoCrop[1] * logo.naturalHeight;
      sw = p.logoCrop[2] * logo.naturalWidth;
      sh = p.logoCrop[3] * logo.naturalHeight;
    } else { sw = logo.naturalWidth; sh = logo.naturalHeight; }
  }
  const aspect = sw > 0 ? sw / sh : 1;
  const wide = aspect > 1.7;
  const bw = wide ? 216 : 168; // badge ~33-42% of card width, logo stays readable
  const bh = wide ? 104 : 168;
  const r = wide ? 52 : 84;
  x.save();
  x.shadowColor = "rgba(0,0,0,0.55)";
  x.shadowBlur = 26;
  x.shadowOffsetY = 8;
  x.beginPath();
  x.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, r);
  x.fillStyle = "rgba(8,8,8,0.82)";
  x.fill();
  x.shadowBlur = 0;
  x.shadowOffsetY = 0;
  x.strokeStyle = p.accent;
  x.lineWidth = 3;
  x.stroke();
  x.clip();
  if (sw > 0 && logo) {
    const pad = wide ? 18 : 22;
    const scale = Math.min((bw - pad * 2) / sw, (bh - pad * 2) / sh);
    const dw = sw * scale, dh = sh * scale;
    x.drawImage(logo, sx, sy, sw, sh, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillStyle = p.fg;
    x.font = `800 ${p.mono.length > 3 ? 44 : 58}px Poppins, Arial, sans-serif`;
    x.fillText(p.mono, cx, cy + 2);
  }
  x.restore();
}

function drawCard(x: CanvasRenderingContext2D, p: Project, img: HTMLImageElement | null, logo: HTMLImageElement | null = null) {
  const W = 512;
  const H = 640;
  const IMG_H = 416; // thumbnail fills top ~65%
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, p.bg[0]);
  g.addColorStop(1, p.bg[1]);
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  if (img && img.naturalWidth > 0) {
    // cover-crop thumbnail into top area, no distortion
    const scale = Math.max(W / img.naturalWidth, IMG_H / img.naturalHeight) * 1.3;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    x.save();
    x.beginPath();
    x.rect(0, 0, W, IMG_H);
    x.clip();
    x.drawImage(img, (W - dw) / 2, (IMG_H - dh) / 2, dw, dh);
    // fade thumbnail into the dark band
    const fade = x.createLinearGradient(0, IMG_H - 110, 0, IMG_H);
    fade.addColorStop(0, "rgba(5,5,5,0)");
    fade.addColorStop(1, "rgba(5,5,5,0.92)");
    x.fillStyle = fade;
    x.fillRect(0, IMG_H - 110, W, 110);
    x.restore();
  } else {
    // monogram fallback while/if thumbnail unavailable
    x.strokeStyle = p.accent + "30";
    x.lineWidth = 2;
    for (let r = 60; r < 420; r += 55) {
      x.beginPath();
      x.arc(256, 220, r, 0, Math.PI * 2);
      x.stroke();
    }
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.shadowColor = p.accent;
    x.shadowBlur = 40;
    x.fillStyle = p.fg;
    const size = p.mono.length > 3 ? 110 : 150;
    x.font = `800 ${size}px Poppins, Arial, sans-serif`;
    x.fillText(p.mono, 256, 220);
    x.shadowBlur = 0;
  }
  if (img && img.naturalWidth > 0) drawLogoBadge(x, p, logo);
  // gold divider under thumbnail
  x.fillStyle = p.accent;
  x.fillRect(228, IMG_H + 26, 56, 4);
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = "#ffffff";
  x.font = "600 31px Poppins, Arial, sans-serif";
  x.fillText(p.name, 256, 512, 452);
  x.fillStyle = p.accent;
  x.font = "500 20px Poppins, Arial, sans-serif";
  x.fillText(p.category.toUpperCase(), 256, 558, 452);
  x.strokeStyle = p.accent;
  x.lineWidth = 4;
  x.strokeRect(14, 14, 484, 612);
}

function makeTexture(p: Project) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const x = c.getContext("2d")!;
  drawCard(x, p, null);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  let thumb: HTMLImageElement | null = null;
  let logoImg: HTMLImageElement | null = null;
  const redraw = () => { drawCard(x, p, thumb, logoImg); t.needsUpdate = true; };
  if (p.image) {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => { thumb = img; redraw(); };
    img.src = p.image;
  }
  if (p.logo) {
    const lg = new Image();
    lg.decoding = "async";
    lg.onload = () => { logoImg = lg; redraw(); };
    lg.src = p.logo;
  }
  return t;
}

function Frame({ p, i, n, tex }: { p: Project; i: number; n: number; tex: THREE.Texture }) {
  const g = useRef<THREE.Group>(null!);
  const a = (i / n) * Math.PI * 2;
  const R = 2.7;
  useFrame((s) => {
    const active = store.activeProject === i;
    const t = s.clock.elapsedTime;
    const target = active ? 1.18 : 0.88;
    g.current.scale.setScalar(lerp(g.current.scale.x, target, 0.08));
    g.current.position.y = Math.sin(t * 0.9 + i * 1.3) * 0.12;
  });
  return (
    <group position={[Math.sin(a) * R, 0, Math.cos(a) * R]} rotation={[0, a, 0]}>
      <group ref={g}>
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[2, 2.5]} />
          <meshBasicMaterial map={tex} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[2.16, 2.66, 0.08]} />
          <Gold rough={0.3} />
        </mesh>
        <mesh position={[0, -1.7, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.35, 0.4, 40]} />
          <meshBasicMaterial color={p.accent} transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function WorkCarousel() {
  const g = useRef<THREE.Group>(null!);
  const [textures, setTextures] = useState<THREE.Texture[] | null>(null);
  useEffect(() => {
    let alive = true;
    const build = () => alive && setTextures(PROJECTS.map(makeTexture));
    const f = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (f?.load) {
      Promise.race([
        f.load("800 100px Poppins").then(() => f.load("600 30px Poppins")),
        new Promise((r) => setTimeout(r, 1500)),
      ])
        .catch(() => undefined)
        .then(build);
    } else build();
    return () => {
      alive = false;
    };
  }, []);
  useEffect(
    () => () => {
      textures?.forEach((t) => t.dispose());
    },
    [textures],
  );
  useFrame((s) => {
    const n = PROJECTS.length;
    const target = -(store.activeProject / n) * Math.PI * 2;
    // shortest path rotation
    let diff = target - g.current.rotation.y;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    g.current.rotation.y += diff * 0.06;
    g.current.rotation.x = lerp(g.current.rotation.x, -store.mouse.y * 0.1 + 0.04, 0.05);
    void s;
  });
  return (
    <Stage index={2} x={3.7} mobileScale={0.45}>
      <group ref={g} scale={0.78}>
        {textures &&
          PROJECTS.map((p, i) => <Frame key={p.slug} p={p} i={i} n={PROJECTS.length} tex={textures[i]} />)}
      </group>
      <mesh position={[0, -1.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.3, 3.1, 80]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
      <pointLight color={GOLD} intensity={25} distance={12} position={[0, 1, 4]} />
    </Stage>
  );
}

/* ---------- Stage 3: Process helix ---------- */
function Helix() {
  const g = useRef<THREE.Group>(null!);
  const spheres = useRef<THREE.InstancedMesh>(null!);
  const rods = useRef<THREE.InstancedMesh>(null!);
  const gates = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const N = 36;
  const H = 7.2;
  useEffect(() => {
    const d = new THREE.Object3D();
    d.rotation.order = "YXZ";
    for (let i = 0; i < N; i++) {
      const y = (i / (N - 1) - 0.5) * H;
      const th = i * 0.55;
      const R = 1.05;
      d.rotation.set(0, 0, 0);
      d.scale.setScalar(1);
      d.position.set(Math.cos(th) * R, y, Math.sin(th) * R);
      d.updateMatrix();
      spheres.current.setMatrixAt(i * 2, d.matrix);
      d.position.set(-Math.cos(th) * R, y, -Math.sin(th) * R);
      d.updateMatrix();
      spheres.current.setMatrixAt(i * 2 + 1, d.matrix);
      d.position.set(0, y, 0);
      d.rotation.set(0, -th, Math.PI / 2);
      d.scale.set(1, 1, 1);
      d.updateMatrix();
      rods.current.setMatrixAt(i, d.matrix);
    }
    spheres.current.instanceMatrix.needsUpdate = true;
    rods.current.instanceMatrix.needsUpdate = true;
  }, []);
  useFrame((s) => {
    g.current.rotation.y = s.clock.elapsedTime * 0.35;
    const step = Math.floor(clamp(store.scrollStage - 3, 0, 0.999) * 4);
    gates.current.forEach((m, i) => {
      if (!m) return;
      m.emissiveIntensity = lerp(m.emissiveIntensity, i <= step ? 2.2 : 0.1, 0.08);
    });
  });
  return (
    <Stage index={3} x={-4.6} mobileScale={0.45}>
      <group ref={g} scale={0.85}>
        <instancedMesh ref={spheres} args={[undefined, undefined, N * 2]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <Gold rough={0.15} />
        </instancedMesh>
        <instancedMesh ref={rods} args={[undefined, undefined, N]}>
          <cylinderGeometry args={[0.014, 0.014, 2.1, 6]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.28} />
        </instancedMesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, -2.7 + i * 1.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.75, 0.045, 12, 90]} />
            <meshStandardMaterial
              ref={(m) => {
                gates.current[i] = m;
              }}
              color="#201a05"
              emissive={GOLD}
              emissiveIntensity={0.1}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
      <pointLight color={GOLD} intensity={20} distance={10} position={[2, 1, 3]} />
    </Stage>
  );
}

/* ---------- Stage 4: Gem ---------- */
function Gem() {
  const g = useRef<THREE.Group>(null!);
  const orb = useRef<THREE.Group>(null!);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.95, 0)), []);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    g.current.rotation.y = t * 0.25;
    g.current.rotation.x = Math.sin(t * 0.3) * 0.3 - store.mouse.y * 0.2;
    orb.current.rotation.y = -t * 0.4;
    orb.current.rotation.z = Math.sin(t * 0.2) * 0.4;
  });
  return (
    <Stage index={4} x={4.4} mobileScale={0.5}>
      <group ref={g}>
        <mesh>
          <icosahedronGeometry args={[1.8, 0]} />
          <meshPhysicalMaterial
            color="#0b0b0b"
            metalness={1}
            roughness={0.08}
            flatShading
            clearcoat={1}
            envMapIntensity={2}
          />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={GOLD} />
        </lineSegments>
        <mesh scale={0.55}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#ffe08a" toneMapped={false} />
        </mesh>
      </group>
      <group ref={orb} rotation={[0.5, 0, 0]}>
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.9, 0, Math.sin(a) * 2.9]} rotation={[a, a, 0]}>
              <boxGeometry args={[0.28, 0.28, 0.28]} />
              {i % 2 ? <Gold /> : <Obsidian />}
            </mesh>
          );
        })}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.9, 0.01, 6, 120]} />
          <meshBasicMaterial color={GOLD} transparent opacity={0.4} />
        </mesh>
      </group>
      <pointLight color={GOLD} intensity={30} distance={12} position={[-2, 2, 4]} />
    </Stage>
  );
}

/* ---------- Stage 5: Globe with arcs ---------- */
const CITIES = {
  karachi: [24.86, 67.0],
  dubai: [25.2, 55.27],
  london: [51.5, -0.12],
  nyc: [40.7, -74.0],
} as const;

function ll(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
}

function Globe() {
  const mobile = useMobile();
  const g = useRef<THREE.Group>(null!);
  const R = 2.7;
  const dots = useMemo(() => {
    const n = mobile ? 1400 : 2600;
    const pos = new Float32Array(n * 3);
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rr = Math.sqrt(1 - y * y);
      const th = ga * i;
      pos.set([Math.cos(th) * rr * R * 1.002, y * R * 1.002, Math.sin(th) * rr * R * 1.002], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [mobile]);

  const arcs = useMemo(() => {
    const from = ll(CITIES.karachi[0], CITIES.karachi[1], R);
    return (["dubai", "london", "nyc"] as const).map((k) => {
      const to = ll(CITIES[k][0], CITIES[k][1], R);
      const mid = from.clone().add(to).multiplyScalar(0.5);
      const lift = 1 + from.distanceTo(to) * 0.16 / R;
      mid.normalize().multiplyScalar(R * lift);
      const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
      return { curve, tube: new THREE.TubeGeometry(curve, 64, 0.014, 6, false) };
    });
  }, []);
  const pulses = useRef<(THREE.Mesh | null)[]>([]);
  const markerRings = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    g.current.rotation.y = -1.9 + Math.sin(t * 0.15) * 0.25 + store.mouse.x * 0.3;
    g.current.rotation.x = 0.3 - store.mouse.y * 0.15;
    arcs.forEach((a, i) => {
      const m = pulses.current[i];
      if (m) m.position.copy(a.curve.getPoint((t * 0.22 + i * 0.33) % 1));
    });
    markerRings.current.forEach((m, i) => {
      if (!m) return;
      const k = (t * 0.8 + i * 0.4) % 1;
      m.scale.setScalar(1 + k * 3);
      (m.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.8;
    });
  });

  const keys = Object.keys(CITIES) as (keyof typeof CITIES)[];
  return (
    <Stage index={5} x={0} y={-0.3} mobileScale={0.6}>
      <group ref={g}>
        <mesh>
          <sphereGeometry args={[R * 0.995, 48, 48]} />
          <meshStandardMaterial color="#0a0905" metalness={0.8} roughness={0.5} transparent opacity={0.92} />
        </mesh>
        <points geometry={dots}>
          <pointsMaterial color={GOLD} size={0.035} sizeAttenuation transparent opacity={0.85} depthWrite={false} />
        </points>
        {arcs.map((a, i) => (
          <group key={i}>
            <mesh geometry={a.tube}>
              <meshBasicMaterial color="#ffe08a" transparent opacity={0.7} />
            </mesh>
            <mesh
              ref={(m) => {
                pulses.current[i] = m;
              }}
            >
              <sphereGeometry args={[0.07, 12, 12]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>
          </group>
        ))}
        {keys.map((k, i) => {
          const p = ll(CITIES[k][0], CITIES[k][1], R * 1.005);
          const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.clone().normalize());
          return (
            <group key={k} position={p} quaternion={q}>
              <mesh>
                <sphereGeometry args={[k === "karachi" ? 0.12 : 0.08, 16, 16]} />
                <meshBasicMaterial color={k === "karachi" ? "#ffffff" : GOLD} toneMapped={false} />
              </mesh>
              <mesh
                ref={(m) => {
                  markerRings.current[i] = m;
                }}
              >
                <ringGeometry args={[0.1, 0.13, 32]} />
                <meshBasicMaterial color={GOLD} transparent opacity={0.6} side={THREE.DoubleSide} />
              </mesh>
            </group>
          );
        })}
        <mesh>
          <sphereGeometry args={[R * 1.12, 40, 40]} />
          <meshBasicMaterial color={GOLD} transparent opacity={0.035} side={THREE.BackSide} />
        </mesh>
      </group>
      <mesh rotation={[Math.PI / 2.2, 0.3, 0]}>
        <torusGeometry args={[3.7, 0.012, 6, 160]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.45} />
      </mesh>
      <pointLight color={GOLD} intensity={25} distance={12} position={[3, 3, 4]} />
    </Stage>
  );
}

export function World() {
  return (
    <>
      <Stars />
      <Gates />
      <HeroCore />
      <ServiceCluster />
      <WorkCarousel />
      <Helix />
      <Gem />
      <Globe />
    </>
  );
}
