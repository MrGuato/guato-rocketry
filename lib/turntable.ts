import {
  DirectionalLight,
  Group,
  HemisphereLight,
  type Material,
  Mesh,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SRGBColorSpace,
  type Texture,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from "three";

export type Move = (from: number, to: number) => number;

export type Framing = { center: number; span: number };

export type Turntable = {
  turn: (radians: number) => void;
  spin: () => void;
  request: () => void;
  dispose: () => void;
};

type TurntableOptions = {
  rocket: Group;
  wrap: Texture;
  reducedMotion: boolean;
  startingTurn: number;
  frame: (move: Move) => Framing;
  onTap?: (raycaster: Raycaster) => void;
};

const startingTilt = 0.12;
const tiltLimit = 0.7;
const tapTravel = 6;
const settled = 0.0005;
const handPace = 7;
const spinPace = 2;

export async function loadWrap(url: string) {
  const wrap = await new TextureLoader().loadAsync(url);
  wrap.flipY = false;
  wrap.colorSpace = SRGBColorSpace;
  return wrap;
}

export function createTurntable(
  canvas: HTMLCanvasElement,
  { rocket, wrap, reducedMotion, startingTurn, frame: arrange, onTap }: TurntableOptions,
): Turntable {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  wrap.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const camera = new PerspectiveCamera(24, 1, 0.1, 200);
  const scene = new Scene();

  const sky = new HemisphereLight(0xffffff, 0x8a8f98, 1.9);
  const key = new DirectionalLight(0xffffff, 2.6);
  key.position.set(6, 9, 8);
  const rim = new DirectionalLight(0xcfe3ff, 1.4);
  rim.position.set(-8, 3, -4);
  scene.add(rocket, sky, key, rim);

  const now = { yaw: startingTurn, tilt: startingTilt };
  const goal = { yaw: startingTurn, tilt: startingTilt };
  let pace = handPace;
  let frame = 0;
  let last = 0;
  let disposed = false;

  const draw = (stamp: number) => {
    frame = 0;
    if (disposed) return;
    const seconds = last ? Math.min((stamp - last) / 1000, 0.05) : 0.016;
    last = stamp;
    let moving = false;
    const approach = (from: number, to: number, speed: number) => {
      if (reducedMotion || Math.abs(to - from) < settled) return to;
      moving = true;
      return from + (to - from) * (1 - Math.exp(-seconds * speed));
    };

    now.yaw = approach(now.yaw, goal.yaw, pace);
    now.tilt = approach(now.tilt, goal.tilt, handPace);
    const { center, span } = arrange((from, to) => approach(from, to, handPace));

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

  const press = (event: PointerEvent) => {
    drag = { x: event.clientX, y: event.clientY, travel: 0 };
    canvas.setPointerCapture(event.pointerId);
  };
  const pull = (event: PointerEvent) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (pace === spinPace) {
      pace = handPace;
      goal.yaw = now.yaw;
    }
    drag = { x: event.clientX, y: event.clientY, travel: drag.travel + Math.abs(dx) + Math.abs(dy) };
    goal.yaw += dx * 0.01;
    if (event.pointerType === "mouse") {
      goal.tilt = Math.max(-tiltLimit, Math.min(tiltLimit, goal.tilt + dy * 0.005));
    }
    request();
  };
  const release = (event: PointerEvent) => {
    if (onTap && drag && drag.travel < tapTravel) {
      const box = canvas.getBoundingClientRect();
      const point = new Vector2(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        1 - ((event.clientY - box.top) / box.height) * 2,
      );
      const raycaster = new Raycaster();
      raycaster.setFromCamera(point, camera);
      onTap(raycaster);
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
    turn: (radians) => {
      pace = handPace;
      goal.yaw += radians;
      request();
    },
    spin: () => {
      if (reducedMotion) return;
      pace = spinPace;
      goal.yaw += Math.PI * 2;
      request();
    },
    request,
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", press);
      canvas.removeEventListener("pointermove", pull);
      canvas.removeEventListener("pointerup", release);
      canvas.removeEventListener("pointercancel", cancel);
      rocket.traverse((child) => {
        if (!(child instanceof Mesh)) return;
        child.geometry.dispose();
        const materials: Material[] = Array.isArray(child.material) ? child.material : [child.material];
        materials.forEach((material) => material.dispose());
      });
      wrap.dispose();
      renderer.dispose();
    },
  };
}
