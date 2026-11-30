import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { useTheme } from '../../context/ThemeContext';
import { RotateCcw, Copy, Check, Eye, SlidersHorizontal } from 'lucide-react';

export interface PhysicalProfile {
  heightCm: number;
  weightKg: number;
  wingspanCm: number;
  standingReachCm: number;
  verticalCm: number;
  sprintSec: string;
  dominantHand: 'Right' | 'Left' | 'Ambidextrous';
  shoeSize: string;
  courtNotes: string;
}

const DEFAULT_PROFILE: PhysicalProfile = {
  heightCm: 185,
  weightKg: 72,
  wingspanCm: 191,
  standingReachCm: 242,
  verticalCm: 64,
  sprintSec: '3.35',
  dominantHand: 'Right',
  shoeSize: 'US 10.5',
  courtNotes: 'Self-directed guard/wing mechanics & back rehabilitation.',
};

const STORAGE_KEY = 'hemant-athlete-physical-profile-v1';

type CameraPreset = 'front' | 'quarter' | 'side' | 'back';
type BodyZone = 'full' | 'wingspan' | 'core' | 'vertical';

const CAMERA_POSITIONS: Record<CameraPreset, [number, number, number]> = {
  front: [0, 1.15, 3.35],
  quarter: [2.2, 1.35, 2.55],
  side: [3.25, 1.15, 0],
  back: [0, 1.15, -3.35],
};

function clampNum(val: unknown, min: number, max: number, fallback: number): number {
  const n = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeProfile(raw: unknown): PhysicalProfile {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return DEFAULT_PROFILE;
  const obj = raw as Record<string, unknown>;
  const hand =
    obj.dominantHand === 'Left' || obj.dominantHand === 'Ambidextrous' ? obj.dominantHand : 'Right';
  return {
    heightCm: clampNum(obj.heightCm, 140, 230, DEFAULT_PROFILE.heightCm),
    weightKg: clampNum(obj.weightKg, 40, 150, DEFAULT_PROFILE.weightKg),
    wingspanCm: clampNum(obj.wingspanCm, 140, 245, DEFAULT_PROFILE.wingspanCm),
    standingReachCm: clampNum(obj.standingReachCm, 180, 300, DEFAULT_PROFILE.standingReachCm),
    verticalCm: clampNum(obj.verticalCm, 20, 130, DEFAULT_PROFILE.verticalCm),
    sprintSec:
      typeof obj.sprintSec === 'string' ? obj.sprintSec.slice(0, 16) : DEFAULT_PROFILE.sprintSec,
    dominantHand: hand,
    shoeSize:
      typeof obj.shoeSize === 'string' ? obj.shoeSize.slice(0, 16) : DEFAULT_PROFILE.shoeSize,
    courtNotes:
      typeof obj.courtNotes === 'string' ? obj.courtNotes.slice(0, 240) : DEFAULT_PROFILE.courtNotes,
  };
}

function loadInitialProfile(): PhysicalProfile {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return sanitizeProfile(JSON.parse(raw));
  } catch {
    return DEFAULT_PROFILE;
  }
}

export const AthleteDummy3D: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const mountRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const dummyGroupRef = useRef<THREE.Group | null>(null);
  const zoneGroupsRef = useRef<{
    wingspan: THREE.Mesh[];
    core: THREE.Mesh[];
    vertical: THREE.Mesh[];
    joints: THREE.Mesh[];
  }>({ wingspan: [], core: [], vertical: [], joints: [] });

  const [profile, setProfile] = useState<PhysicalProfile>(loadInitialProfile);
  const [preset, setPreset] = useState<CameraPreset>('quarter');
  const [zone, setZone] = useState<BodyZone>('full');
  const [autoRotate, setAutoRotate] = useState(() =>
    typeof window === 'undefined'
      ? true
      : !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [wireframe, setWireframe] = useState(false);
  const [editing, setEditing] = useState(true);
  const [copied, setCopied] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }, [profile]);

  // Build Three.js scene once and update materials/proportions reactively
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(...CAMERA_POSITIONS.quarter);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.98, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.1;
    controls.maxDistance = 5.4;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.1;
    controlsRef.current = controls;

    // Studio Darkroom Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.5);
    keyLight.position.set(2.5, 4.5, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 0.9);
    rimLight.position.set(-3.2, 2.4, -2.5);
    scene.add(rimLight);

    // Court Floor Grid + Calibration Circle
    const grid = new THREE.GridHelper(6, 18, 0x6b655e, 0x3a3631);
    grid.position.y = 0;
    scene.add(grid);

    const ringGeo = new THREE.RingGeometry(0.62, 0.64, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd97706,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = 0.004;
    scene.add(floorRing);

    // Articulated Humanoid Dummy
    const dummy = new THREE.Group();
    dummyGroupRef.current = dummy;
    scene.add(dummy);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xe6dfd3,
      roughness: 0.48,
      metalness: 0.12,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xe5933a,
      roughness: 0.35,
      metalness: 0.25,
    });
    const ballMat = new THREE.MeshStandardMaterial({
      color: 0xc2591a,
      roughness: 0.65,
      metalness: 0.05,
    });

    const wingspanMeshes: THREE.Mesh[] = [];
    const coreMeshes: THREE.Mesh[] = [];
    const verticalMeshes: THREE.Mesh[] = [];
    const jointMeshes: THREE.Mesh[] = [];

    const addPart = (
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      pos: [number, number, number],
      rot: [number, number, number] = [0, 0, 0],
      bucket?: THREE.Mesh[]
    ) => {
      const mesh = new THREE.Mesh(geo, mat.clone());
      mesh.position.set(...pos);
      mesh.rotation.set(...rot);
      dummy.add(mesh);
      if (bucket) bucket.push(mesh);
      return mesh;
    };

    // Head & Neck
    addPart(new THREE.SphereGeometry(0.115, 24, 20), bodyMat, [0, 1.72, 0], [0, 0, 0], coreMeshes);
    addPart(new THREE.CylinderGeometry(0.045, 0.052, 0.1, 16), bodyMat, [0, 1.57, 0], [0, 0, 0], coreMeshes);

    // Upper Torso & Pelvis
    addPart(new THREE.CylinderGeometry(0.195, 0.145, 0.42, 20), bodyMat, [0, 1.32, 0], [0, 0, 0], coreMeshes);
    addPart(new THREE.CylinderGeometry(0.145, 0.155, 0.18, 20), bodyMat, [0, 1.01, 0], [0, 0, 0], coreMeshes);

    // Shoulder Bar (Wingspan Reference)
    addPart(new THREE.CylinderGeometry(0.036, 0.036, 0.46, 16), accentMat, [0, 1.48, 0], [0, 0, Math.PI / 2], jointMeshes);

    // Left & Right Arms (slightly athletic A-stance)
    [-1, 1].forEach((side) => {
      // Shoulder joint
      addPart(new THREE.SphereGeometry(0.056, 16, 14), accentMat, [side * 0.24, 1.48, 0], [0, 0, 0], jointMeshes);
      // Upper arm
      addPart(new THREE.CylinderGeometry(0.046, 0.038, 0.29, 16), bodyMat, [side * 0.29, 1.33, 0.02], [0.06, 0, side * -0.22], wingspanMeshes);
      // Elbow joint
      addPart(new THREE.SphereGeometry(0.042, 14, 12), accentMat, [side * 0.33, 1.18, 0.04], [0, 0, 0], jointMeshes);
      // Forearm
      addPart(new THREE.CylinderGeometry(0.036, 0.028, 0.27, 16), bodyMat, [side * 0.36, 1.04, 0.09], [-0.28, 0, side * -0.14], wingspanMeshes);
      // Hand
      addPart(new THREE.BoxGeometry(0.05, 0.085, 0.03), bodyMat, [side * 0.38, 0.89, 0.14], [-0.2, 0, 0], wingspanMeshes);
    });

    // Legs (Athletic court stance)
    [-1, 1].forEach((side) => {
      // Hip joint
      addPart(new THREE.SphereGeometry(0.058, 16, 14), accentMat, [side * 0.105, 0.92, 0], [0, 0, 0], jointMeshes);
      // Thigh
      addPart(new THREE.CylinderGeometry(0.068, 0.052, 0.42, 18), bodyMat, [side * 0.125, 0.7, 0.02], [-0.05, 0, side * -0.06], verticalMeshes);
      // Knee joint
      addPart(new THREE.SphereGeometry(0.05, 16, 14), accentMat, [side * 0.14, 0.48, 0.03], [0, 0, 0], jointMeshes);
      // Shin
      addPart(new THREE.CylinderGeometry(0.048, 0.034, 0.41, 18), bodyMat, [side * 0.145, 0.27, 0.01], [0.04, 0, 0], verticalMeshes);
      // Ankle + Shoe
      addPart(new THREE.SphereGeometry(0.036, 12, 10), accentMat, [side * 0.145, 0.07, 0], [0, 0, 0], jointMeshes);
      addPart(new THREE.BoxGeometry(0.085, 0.065, 0.2), bodyMat, [side * 0.145, 0.032, 0.045], [0, 0, 0], verticalMeshes);
    });

    // Basketball at right hand
    addPart(new THREE.SphereGeometry(0.118, 24, 20), ballMat, [0.43, 0.74, 0.18], [0, 0, 0], wingspanMeshes);

    zoneGroupsRef.current = {
      wingspan: wingspanMeshes,
      core: coreMeshes,
      vertical: verticalMeshes,
      joints: jointMeshes,
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let raf = 0;
    const animate = () => {
      raf = window.requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.LineSegments) {
          obj.geometry?.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat?.dispose();
          }
        }
      });
      bodyMat.dispose();
      accentMat.dispose();
      ballMat.dispose();
      controls.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  // Update scene background, dummy proportions, highlight zone, wireframe, and autoRotate
  useEffect(() => {
    const dummy = dummyGroupRef.current;
    if (!dummy) return;

    const heightScale = Math.max(0.85, Math.min(1.22, profile.heightCm / 185));
    const widthScale = Math.max(0.82, Math.min(1.28, profile.weightKg / 72));
    const armRatio = Math.max(0.9, Math.min(1.16, profile.wingspanCm / Math.max(profile.heightCm, 140)));

    dummy.scale.set(
      (0.75 + widthScale * 0.25) * armRatio,
      heightScale,
      0.75 + widthScale * 0.25
    );

    const scene = dummy.parent as THREE.Scene | null;
    if (scene) {
      scene.background = new THREE.Color(isDark ? 0x161412 : 0xeae5dd);
    }

    const baseColor = isDark ? 0xe6dfd3 : 0x26221e;
    const accentColor = isDark ? 0xe5933a : 0xb5451b;
    const dimColor = isDark ? 0x5c554c : 0x9b9388;

    const { wingspan, core, vertical, joints } = zoneGroupsRef.current;

    const applyHighlight = (meshes: THREE.Mesh[], active: boolean, dimmed: boolean) => {
      meshes.forEach((m) => {
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.wireframe = wireframe;
        mat.color.setHex(active ? accentColor : dimmed ? dimColor : baseColor);
      });
    };

    const isFull = zone === 'full';
    applyHighlight(wingspan, zone === 'wingspan', !isFull && zone !== 'wingspan');
    applyHighlight(core, zone === 'core', !isFull && zone !== 'core');
    applyHighlight(vertical, zone === 'vertical', !isFull && zone !== 'vertical');

    joints.forEach((m) => {
      const mat = m.material as THREE.MeshStandardMaterial;
      mat.wireframe = wireframe;
      mat.color.setHex(accentColor);
    });
  }, [isDark, profile.heightCm, profile.weightKg, profile.wingspanCm, zone, wireframe]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const handlePreset = (next: CameraPreset) => {
    setPreset(next);
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (cam && ctrl) {
      cam.position.set(...CAMERA_POSITIONS[next]);
      ctrl.target.set(0, 0.98, 0);
      ctrl.update();
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(profile, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      {/* Left 7 cols: Interactive 3D Viewport */}
      <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap gap-1">
            {(['front', 'quarter', 'side', 'back'] as CameraPreset[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handlePreset(p)}
                className={`min-h-[44px] min-w-[44px] px-3 text-xs capitalize border transition-colors cursor-pointer ${
                  preset === p
                    ? 'border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--text-on-accent)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {p === 'quarter' ? '3/4' : p}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setWireframe((w) => !w)}
              className={`min-h-[44px] min-w-[44px] px-3 text-xs border transition-colors cursor-pointer ${
                wireframe
                  ? 'border-[var(--accent-amber)] text-[var(--accent-amber)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Mesh
            </button>
            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              className={`min-h-[44px] min-w-[44px] px-3 text-xs border transition-colors cursor-pointer ${
                autoRotate
                  ? 'border-[var(--accent-amber)] text-[var(--accent-amber)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Orbit
            </button>
          </div>
        </div>

        <div className="relative w-full h-[460px] sm:h-[520px]">
          {webglReady ? (
            <div
              ref={mountRef}
              className="w-full h-full cursor-grab active:cursor-grabbing"
              aria-label="Interactive 3D athlete physical proportion dummy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-sm text-[var(--text-muted)]">
              3D WebGL preview unavailable in this browser; physical data inputs remain active.
            </div>
          )}

          {/* Zone Focus Bar */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="pointer-events-auto inline-flex flex-wrap gap-1 bg-[var(--nav-bg)] backdrop-blur-md p-1 border border-[var(--border-subtle)]">
              {(
                [
                  ['full', 'Full body'],
                  ['wingspan', 'Wingspan'],
                  ['core', 'Core'],
                  ['vertical', 'Lower / Jump'],
                ] as [BodyZone, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setZone(key)}
                  className={`min-h-[44px] min-w-[44px] px-3 text-xs transition-colors cursor-pointer ${
                    zone === key
                      ? 'bg-[var(--accent-amber)] text-[var(--text-on-accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="px-2.5 py-1 bg-[var(--nav-bg)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] tabular-nums">
              Drag to rotate · Scroll to zoom
            </span>
          </div>
        </div>
      </div>

      {/* Right 5 cols: Live Physical Data Ledger & Editor */}
      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <span className="text-xs text-[var(--accent-amber)]">Biometric combine plate</span>
              <h3 className="text-2xl sm:text-3xl text-[var(--text-primary)] mt-1">
                Physical Data
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setEditing((e) => !e)}
              className="min-h-[44px] px-3.5 border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] hover:border-[var(--accent-amber)] transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              {editing ? <Eye size={14} aria-hidden="true" /> : <SlidersHorizontal size={14} aria-hidden="true" />}
              <span>{editing ? 'View ledger' : 'Edit data'}</span>
            </button>
          </div>

          {editing ? (
            <div className="grid grid-cols-2 gap-4 text-sm">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">Height (cm)</span>
                <input
                  type="number"
                  min={140}
                  max={230}
                  value={profile.heightCm}
                  onChange={(e) =>
                    setProfile({ ...profile, heightCm: clampNum(e.target.value, 140, 230, 185) })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] tabular-nums focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">Weight (kg)</span>
                <input
                  type="number"
                  min={40}
                  max={150}
                  value={profile.weightKg}
                  onChange={(e) =>
                    setProfile({ ...profile, weightKg: clampNum(e.target.value, 40, 150, 72) })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] tabular-nums focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">Wingspan (cm)</span>
                <input
                  type="number"
                  min={140}
                  max={245}
                  value={profile.wingspanCm}
                  onChange={(e) =>
                    setProfile({ ...profile, wingspanCm: clampNum(e.target.value, 140, 245, 191) })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] tabular-nums focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">Standing Reach (cm)</span>
                <input
                  type="number"
                  min={180}
                  max={300}
                  value={profile.standingReachCm}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      standingReachCm: clampNum(e.target.value, 180, 300, 242),
                    })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] tabular-nums focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">Vertical Jump (cm)</span>
                <input
                  type="number"
                  min={20}
                  max={130}
                  value={profile.verticalCm}
                  onChange={(e) =>
                    setProfile({ ...profile, verticalCm: clampNum(e.target.value, 20, 130, 64) })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] tabular-nums focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">3/4 Sprint (sec)</span>
                <input
                  type="text"
                  maxLength={16}
                  value={profile.sprintSec}
                  onChange={(e) =>
                    setProfile({ ...profile, sprintSec: e.target.value.slice(0, 16) })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] tabular-nums focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">Dominant Hand</span>
                <select
                  value={profile.dominantHand}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      dominantHand: e.target.value as PhysicalProfile['dominantHand'],
                    })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] focus:border-[var(--accent-amber)] focus:outline-none"
                >
                  <option value="Right">Right</option>
                  <option value="Left">Left</option>
                  <option value="Ambidextrous">Ambidextrous</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">Shoe Size</span>
                <input
                  type="text"
                  maxLength={16}
                  value={profile.shoeSize}
                  onChange={(e) =>
                    setProfile({ ...profile, shoeSize: e.target.value.slice(0, 16) })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </label>

              <label className="col-span-2 flex flex-col gap-1.5">
                <span className="text-xs text-[var(--text-muted)]">Conditioning & Focus Note</span>
                <input
                  type="text"
                  maxLength={240}
                  value={profile.courtNotes}
                  onChange={(e) =>
                    setProfile({ ...profile, courtNotes: e.target.value.slice(0, 240) })
                  }
                  className="min-h-[44px] px-3 bg-[var(--bg-primary)] border border-[var(--color-muted)] text-[var(--text-primary)] focus:border-[var(--accent-amber)] focus:outline-none"
                />
              </label>
            </div>
          ) : (
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div className="border-b border-[var(--border-subtle)] pb-2.5">
                <dt className="text-xs text-[var(--text-muted)]">Height</dt>
                <dd className="text-lg text-[var(--text-primary)] tabular-nums mt-0.5">{profile.heightCm} cm</dd>
              </div>
              <div className="border-b border-[var(--border-subtle)] pb-2.5">
                <dt className="text-xs text-[var(--text-muted)]">Weight</dt>
                <dd className="text-lg text-[var(--text-primary)] tabular-nums mt-0.5">{profile.weightKg} kg</dd>
              </div>
              <div className="border-b border-[var(--border-subtle)] pb-2.5">
                <dt className="text-xs text-[var(--text-muted)]">Wingspan</dt>
                <dd className="text-lg text-[var(--accent-amber)] tabular-nums mt-0.5">
                  {profile.wingspanCm} cm ({profile.wingspanCm - profile.heightCm >= 0 ? '+' : ''}
                  {profile.wingspanCm - profile.heightCm} cm)
                </dd>
              </div>
              <div className="border-b border-[var(--border-subtle)] pb-2.5">
                <dt className="text-xs text-[var(--text-muted)]">Standing Reach</dt>
                <dd className="text-lg text-[var(--text-primary)] tabular-nums mt-0.5">{profile.standingReachCm} cm</dd>
              </div>
              <div className="border-b border-[var(--border-subtle)] pb-2.5">
                <dt className="text-xs text-[var(--text-muted)]">Vertical Jump</dt>
                <dd className="text-lg text-[var(--text-primary)] tabular-nums mt-0.5">{profile.verticalCm} cm</dd>
              </div>
              <div className="border-b border-[var(--border-subtle)] pb-2.5">
                <dt className="text-xs text-[var(--text-muted)]">3/4 Sprint</dt>
                <dd className="text-lg text-[var(--text-primary)] tabular-nums mt-0.5">{profile.sprintSec} s</dd>
              </div>
            </dl>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyJson}
              className="min-h-[44px] px-4 border border-[var(--border-strong)] text-xs text-[var(--text-primary)] hover:border-[var(--accent-amber)] transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? 'JSON copied' : 'Copy JSON'}</span>
            </button>

            <button
              type="button"
              onClick={() => setProfile(DEFAULT_PROFILE)}
              className="min-h-[44px] px-3 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
          <span className="text-xs text-[var(--text-muted)]">
            Saved locally in your browser only.
          </span>
        </div>
      </div>
    </div>
  );
};
