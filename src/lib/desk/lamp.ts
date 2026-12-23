import {
  AdditiveBlending,
  CircleGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  SphereGeometry,
  Vector3,
} from "three";
import { add, approach, cylinder, rod, type DeskObject, type Kit } from "@/lib/desk/kit";
import { flat } from "@/lib/desk/toon";

/** Jaryq Lab ("jaryq" is Kazakh for light): scrolling turns the lamp up. */
export function buildLamp(kit: Kit): DeskObject {
  const root = new Group();
  const orange = flat("#ff8e03");

  add(root, cylinder(0.78, 0.86, 0.2, 40), orange, -0.5, 0.1, 0);
  const foot = new Vector3(-0.5, 0.2, 0);
  const elbow = new Vector3(-1.05, 1.75, 0);
  const neck = new Vector3(0.45, 3.1, 0);
  rod(root, foot, elbow, 0.065, kit.dark);
  rod(root, elbow, neck, 0.065, kit.dark);
  const joint = cylinder(0.14, 0.14, 0.24, 20).rotateX(Math.PI / 2);
  for (const p of [foot, elbow, neck]) add(root, joint, orange, p.x, p.y, p.z);

  // The switch
  const knob = add(root, cylinder(0.1, 0.1, 0.09, 18), kit.key, -0.5, 0.24, 0.5);

  const head = new Group();
  head.position.copy(neck);
  head.rotation.z = 0.32;
  root.add(head);
  add(head, cylinder(0.22, 0.22, 0.26), kit.dark, 0.05, -0.02, 0);
  const shade = add(head, cylinder(0.26, 0.8, 0.78, 40), orange, 0.05, -0.5, 0);
  shade.material.side = DoubleSide;
  const glow = new MeshBasicMaterial({ color: "#fff3c4" });
  const bulb = new Mesh(new SphereGeometry(0.3, 24, 16), glow);
  bulb.position.set(0.05, -0.86, 0);
  head.add(bulb);

  const beam = (opacity: number) =>
    new MeshBasicMaterial({
      color: "#ffd9a0",
      transparent: true,
      opacity,
      depthWrite: false,
      side: DoubleSide,
      blending: AdditiveBlending,
    });
  const coneMat = beam(0);
  const cone = new Mesh(new CylinderGeometry(0.74, 1.5, 1.95, 48, 1, true), coneMat);
  cone.position.set(0.82, 1.3, 0);
  cone.rotation.z = 0.1;
  const poolMat = beam(0);
  const pool = new Mesh(new CircleGeometry(1.55, 48), poolMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0.9, 0.03, 0);
  for (const m of [bulb, cone, pool]) m.raycast = () => {};
  root.add(cone, pool);

  let on = true;
  let level = 0;
  return {
    root,
    tap: () => {
      on = !on;
    },
    update(t) {
      const before = level;
      level = approach(level, on ? (t.active ? 0.35 + 0.65 * t.progress : 0.45) : 0, 6, t);
      coneMat.opacity = level * 0.1;
      poolMat.opacity = level * 0.26;
      glow.color.setRGB(0.35 + level, 0.33 + level * 0.9, 0.3 + level * 0.6);
      knob.position.y = on ? 0.21 : 0.25;
      return level !== before;
    },
  };
}
