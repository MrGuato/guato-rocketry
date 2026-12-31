import { Box3, Color, Group, Mesh, MeshStandardMaterial, type Object3D, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { createTurntable, loadWrap } from "./turntable";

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

const partOf = (name: string): PartId => (name.startsWith("fin") ? "fins" : (name as PartId));

export async function createRocketScene(
  canvas: HTMLCanvasElement,
  { reducedMotion, onSelect }: { reducedMotion: boolean; onSelect: (part: PartId | null) => void },
): Promise<RocketScene> {
  const [model, wrap] = await Promise.all([
    new GLTFLoader().loadAsync("/models/jd-1.glb"),
    loadWrap("/models/jd-1-wrap.webp"),
  ]);

  const rocket = new Group();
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
  let spread = 0;
  const fade = new Map<PartId, number>();

  const turntable = createTurntable(canvas, {
    rocket,
    wrap,
    reducedMotion,
    startingTurn,
    frame: (move) => {
      spread = move(spread, view.apart ? 1 : 0);
      pieces.forEach(({ part, object, direction, materials }, index) => {
        object.position
          .copy(homes[index])
          .addScaledVector(direction, finReach * spread)
          .setY(homes[index].y + slide[part] * spread);
        const visible = view.selected === null || view.selected === part ? 1 : 0.14;
        const opacity = move(fade.get(part) ?? 1, visible);
        fade.set(part, opacity);
        materials.forEach((material) => {
          material.opacity = opacity;
          material.depthWrite = opacity > 0.9;
        });
      });
      return {
        center: assembledCenter + (apartCenter - assembledCenter) * spread,
        span: assembledSpan + (apartSpan - assembledSpan) * spread,
      };
    },
    onTap: (raycaster) => {
      const [hit] = raycaster.intersectObjects(pieces.map(({ object }) => object), true);
      const piece = hit && pieces.find(({ object }) => object === hit.object || object.children.includes(hit.object));
      onSelect(piece?.part ?? null);
    },
  });

  return {
    setView: (next) => {
      view = next;
      turntable.request();
    },
    turn: turntable.turn,
    dispose: turntable.dispose,
  };
}
