import {
  Box3,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  type Object3D,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export type PartId = "cap" | "motor" | "fins" | "tail" | "tube" | "chute" | "nose";

type Piece = { part: PartId; object: Object3D; direction: Vector3; materials: MeshStandardMaterial[] };

export type RocketView = { apart: boolean; selected: PartId | null };

export type RocketScene = {
  setView: (view: RocketView) => void;
  turn: (radians: number) => void;
  dispose: () => void;
};

const slide: Record<PartId, number> = {
  cap: -1.9,
  motor: -1.5,
  tail: -0.2,
  fins: -0.2,
  tube: 1.65,
  chute: 5,
  nose: 3.96,
};

const finReach = 0.62;
const assembledCenter = 4.21;
const apartCenter = 5.24;
const assembledSpan = 9.8;
const apartSpan = 16;
const startingTurn = 0.6;
const tiltLimit = 0.7;
const settled = 0.0005;

const partOf = (name: string): PartId => (name.startsWith("fin") ? "fins" : (name as PartId));

export async function createRocketScene(
  canvas: HTMLCanvasElement,
  { reducedMotion, onSelect }: { reducedMotion: boolean; onSelect: (part: PartId | null) => void },
): Promise<RocketScene> {
  const [model, wrap] = await Promise.all([
    new GLTFLoader().loadAsync("/models/jd-1.glb"),
    new TextureLoader().loadAsync("/models/jd-1-wrap.webp"),
  ]);
  wrap.flipY = false;
  wrap.colorSpace = SRGBColorSpace;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  wrap.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const scene = new Scene();
  const camera = new PerspectiveCamera(24, 1, 0.1, 200);
  const rocket = new Group();
  scene.add(rocket);

  const sky = new HemisphereLight(0xffffff, 0x8a8f98, 1.9);
  const key = new DirectionalLight(0xffffff, 2.6);
  key.position.set(6, 9, 8);
  const rim = new DirectionalLight(0xcfe3ff, 1.4);
  rim.position.set(-8, 3, -4);
  scene.add(sky, key, rim);

  const pieces: Piece[] = [...model.scene.children].map((object) => {
    const part = partOf(object.name);
    const materials: MeshStandardMaterial[] = [];
    object.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      const material = (child.material as MeshStandardMaterial).clone();
      if (material.name === "decal") {
        material.map = wrap;
        material.color = new Color(0xffffff);
      }
      material.transparent = true;
      child.material = material;
      materials.push(material);
    });
    const center = new Box3().setFromObject(object).getCenter(new Vector3());
    const direction = part === "fins" ? new Vector3(center.x, 0, center.z).normalize() : new Vector3();
    rocket.add(object);
    return { part, object, direction, materials };
  });
  const homes = pieces.map(({ object }) => object.position.clone());

  let view: RocketView = { apart: false, selected: null };
  const now = { spread: 0, yaw: startingTurn, tilt: 0.12, fade: new Map<PartId, number>() };
  const goal = { yaw: startingTurn, tilt: 0.12 };
  let frame = 0;
  let last = 0;
  let disposed = false;

  const approach = (from: number, to: number, seconds: number) =>
    reducedMotion || Math.abs(to - from) < settled ? to : from + (to - from) * (1 - Math.exp(-seconds * 7));

  const draw = (stamp: number) => {
    frame = 0;
    if (disposed) return;
    const seconds = last ? Math.min((stamp - last) / 1000, 0.05) : 0.016;
    last = stamp;
    let moving = false;
    const move = (from: number, to: number) => {
      const next = approach(from, to, seconds);
      if (next !== to) moving = true;
      return next;
    };

    now.spread = move(now.spread, view.apart ? 1 : 0);
    now.yaw = move(now.yaw, goal.yaw);
    now.tilt = move(now.tilt, goal.tilt);

    pieces.forEach(({ part, object, direction, materials }, index) => {
      object.position
        .copy(homes[index])
        .addScaledVector(direction, finReach * now.spread)
        .setY(homes[index].y + slide[part] * now.spread);
      const visible = view.selected === null || view.selected === part ? 1 : 0.14;
      const opacity = move(now.fade.get(part) ?? 1, visible);
      now.fade.set(part, opacity);
      materials.forEach((material) => {
        material.opacity = opacity;
        material.depthWrite = opacity > 0.9;
      });
    });

    const center = assembledCenter + (apartCenter - assembledCenter) * now.spread;
    const span = assembledSpan + (apartSpan - assembledSpan) * now.spread;
    const distance = span / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.position.set(0, center + Math.sin(now.tilt) * distance, Math.cos(now.tilt) * distance);
    camera.lookAt(0, center, 0);
    rocket.rotation.y = now.yaw;
    renderer.render(scene, camera);
    if (moving) request();
    else last = 0;
  };

  const request = () => {
    if (!frame && !disposed) frame = requestAnimationFrame(draw);
  };

  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    request();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  let drag: { x: number; y: number; travel: number } | null = null;
  const raycaster = new Raycaster();

  const press = (event: PointerEvent) => {
    drag = { x: event.clientX, y: event.clientY, travel: 0 };
    canvas.setPointerCapture(event.pointerId);
  };
  const pull = (event: PointerEvent) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag = { x: event.clientX, y: event.clientY, travel: drag.travel + Math.abs(dx) + Math.abs(dy) };
    goal.yaw += dx * 0.01;
    if (event.pointerType === "mouse") {
      goal.tilt = Math.max(-tiltLimit, Math.min(tiltLimit, goal.tilt + dy * 0.005));
    }
    request();
  };
  const release = (event: PointerEvent) => {
    if (drag && drag.travel < 6) {
      const box = canvas.getBoundingClientRect();
      const point = new Vector2(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        1 - ((event.clientY - box.top) / box.height) * 2,
      );
      raycaster.setFromCamera(point, camera);
      const [hit] = raycaster.intersectObjects(pieces.map(({ object }) => object), true);
      const piece = hit && pieces.find(({ object }) => object === hit.object || object.children.includes(hit.object));
      onSelect(piece?.part ?? null);
    }
    drag = null;
  };
  const cancel = () => {
    drag = null;
  };
  canvas.addEventListener("pointerdown", press);
  canvas.addEventListener("pointermove", pull);
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", cancel);

  resize();

  return {
    setView: (next) => {
      view = next;
      request();
    },
    turn: (radians) => {
      goal.yaw += radians;
      request();
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", press);
      canvas.removeEventListener("pointermove", pull);
      canvas.removeEventListener("pointerup", release);
      canvas.removeEventListener("pointercancel", cancel);
      scene.traverse((child) => {
        if (!(child instanceof Mesh)) return;
        child.geometry.dispose();
        (child.material as MeshStandardMaterial).dispose();
      });
      wrap.dispose();
      renderer.dispose();
    },
  };
}
