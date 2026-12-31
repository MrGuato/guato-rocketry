import { Box3, Color, Mesh, MeshStandardMaterial, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { createTurntable, loadWrap, type Turntable } from "./turntable";

export type RocketModel = "jd-1" | "jdn-1" | "jdn-1b";

const margin = 1.1;
const startingTurn = 0.25;

export async function createSpinScene(
  canvas: HTMLCanvasElement,
  { model, reducedMotion }: { model: RocketModel; reducedMotion: boolean },
): Promise<Turntable> {
  const [{ scene: rocket }, wrap] = await Promise.all([
    new GLTFLoader().loadAsync(`/models/${model}.glb`),
    loadWrap(`/models/${model}-wrap.webp`),
  ]);
  rocket.traverse((child) => {
    if (!(child instanceof Mesh) || !(child.material instanceof MeshStandardMaterial)) return;
    if (!child.material.name.startsWith("dec")) return;
    child.material.map = wrap;
    child.material.color = new Color(0xffffff);
  });

  const box = new Box3().setFromObject(rocket);
  const framing = {
    center: box.getCenter(new Vector3()).y,
    span: box.getSize(new Vector3()).y * margin,
  };
  return createTurntable(canvas, { rocket, wrap, reducedMotion, startingTurn, frame: () => framing });
}
