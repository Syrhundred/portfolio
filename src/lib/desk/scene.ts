import {
  CircleGeometry,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Object3D,
} from "three";
import { buildBadge } from "@/lib/desk/badge";
import { buildBook } from "@/lib/desk/book";
import { buildComputer, type Key } from "@/lib/desk/computer";
import { buildKey, buildLaptop, buildPhone } from "@/lib/desk/gadgets";
import { buildKiosk } from "@/lib/desk/kiosk";
import { add, approach, box, createKit, type DeskObject, type Kit, type Tick } from "@/lib/desk/kit";
import { buildLamp } from "@/lib/desk/lamp";
import { createScreen } from "@/lib/desk/screen";
import { DESK, stations } from "@/lib/desk/stations";
import { flat, outline } from "@/lib/desk/toon";
import { HOME_LON } from "@/lib/globe";
import { buildThings, type Thing } from "@/lib/desk/things";
import { buildWall, WALL_Z } from "@/lib/desk/wall";
import type { RoomThing } from "@/data/room";
import type { Station } from "@/lib/station";
import type { Theme } from "@/lib/theme";

const SCREEN_MS = 80; // the CRT redraws at this rate, like the ASCII globe
const GLOBE = -(0.6 * Math.PI) / 180 / SCREEN_MS; // rad/ms
const BLINK_MS = 530;
/** Spring rates, 1/s (critically damped): camera flights, and drags settling. */
const FLIGHT = 3;
const SETTLE = 3.2;
const MAX_FLING = 26; // rad/s
const WHEE = 8; // rad/s: a fling this hard gets a cheer
const TAP_PX = 6;
const FOV = 26;
const MIN_VIEW = 90; // px

export type Handlers = {
  onSpin: () => void;
  onWhee: () => void;
  onTheme: (theme: Theme) => void;
  /** The stage is being scrolled away (phones). */
  onLeaving: (leaving: boolean) => void;
  /** Another object was clicked. */
  onOpen: (station: Station) => void;
  /**
   * What the pointer is on: an object that opens another page, or a personal
   * thing with a line about it.
   */
  onHover: (target: Station | RoomThing | null) => void;
};

export type Desk = Awaited<ReturnType<typeof createDesk>>;

/** One step of a critically damped spring; exact, so any frame rate is fine. */
class Spring {
  v = 0;
  constructor(
    public x: number,
    readonly rate: number,
  ) {}
  step(goal: number, dt: number) {
    const a = this.x - goal;
    const b = this.v + this.rate * a;
    const e = Math.exp(-this.rate * dt);
    this.x = goal + (a + b * dt) * e;
    this.v = (b - this.rate * (a + b * dt)) * e;
    if (Math.abs(this.x - goal) < 1e-4 && Math.abs(this.v) < 1e-3) this.jump(goal);
  }
  jump(goal: number) {
    this.x = goal;
    this.v = 0;
  }
}

/** Builds the desk once. Throws when WebGL is unavailable. */
export async function createDesk({ onLost }: { onLost: () => void }) {
  const renderer = new WebGLRenderer({ antialias: true });
  const canvas = renderer.domElement;
  canvas.className = "pointer-events-none block size-full";
  canvas.addEventListener("webglcontextlost", onLost);

  // Screens, legends and stickers are drawn with the page's own fonts.
  const css = getComputedStyle(document.documentElement);
  const mono = `${css.getPropertyValue("--font-plex-mono")}, monospace`;
  const display = `${css.getPropertyValue("--font-unbounded")}, sans-serif`;
  await Promise.allSettled([
    document.fonts.load(`20px ${mono}`, "A@●←"),
    document.fonts.load(`800 20px ${display}`, "TS"),
  ]);

  const kit = createKit(mono, display);
  const screen = createScreen(mono);
  const computer = buildComputer(kit, screen.texture);
  const builders: Record<Exclude<Station, "home">, (kit: Kit) => DeskObject> = {
    "globerce-capital": buildKiosk,
    "jaryq-lab": buildLamp,
    mindwave: buildBook,
    seruen: buildPhone,
    edukey: buildKey,
    ecosystem: buildLaptop,
    about: buildBadge,
  };

  const scene = new Scene();
  const background = new Color();
  scene.background = background;

  const top = flat("#ffffff");
  const slab = add(
    scene,
    box(DESK.to - DESK.from, 0.5, DESK.depth, 0.2),
    top,
    (DESK.from + DESK.to) / 2,
    -0.25,
    0,
  );
  slab.raycast = () => {};

  const shade = new MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.12, depthWrite: false });
  const disc = new CircleGeometry(1, 48);
  const objects = {} as Record<Station, DeskObject & { hop: number }>;
  for (const name of Object.keys(stations) as Station[]) {
    const { at, fit } = stations[name];
    const object: DeskObject = name === "home" ? { root: new Group() } : builders[name](kit);
    if (name === "home") object.root.add(computer.root);
    object.root.position.set(at[0], 0, at[1]);
    object.root.userData.station = name;
    scene.add(object.root);
    objects[name] = { ...object, hop: 1 };

    const shadow = new Mesh(disc, shade);
    shadow.rotation.x = -Math.PI / 2;
    const r = name === "home" ? 2.5 : fit[0] * 0.42;
    shadow.scale.set(r, r * (name === "home" ? 0.95 : 0.72), 1);
    shadow.position.set(at[0], 0.012, at[1] + (name === "home" ? 0.35 : 0.1));
    shadow.raycast = () => {};
    scene.add(shadow);
  }

  // Personal things: on the desk, and on the wall behind it
  const wall = buildWall(kit, shade);
  scene.add(wall.root);
  const standing = buildThings(kit);
  for (const { root, shadow: r } of standing) {
    scene.add(root);
    if (!r) continue;
    const shadow = new Mesh(disc, shade);
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.set(r, r * 0.72, 1);
    shadow.position.set(root.position.x + 0.06, 0.014, root.position.z + 0.06);
    shadow.raycast = () => {};
    scene.add(shadow);
  }
  const things = [...standing, ...wall.things];
  for (const thing of things) {
    if (thing.id) thing.root.userData.thing = thing;
    else thing.root.traverse((o) => (o.raycast = () => {}));
  }

  const camera = new PerspectiveCamera(FOV, 1, 1, 160);
  const ray = new Raycaster();

  let station: Station = "home";
  let theme: Theme = "light";
  let placed = false; // the first pose is a cut, not a flight
  const flight = Object.fromEntries(
    ["x", "y", "z", "az", "el", "dist"].map((k) => [k, new Spring(0, FLIGHT)]),
  ) as Record<"x" | "y" | "z" | "az" | "el" | "dist", Spring>;
  const orbit = new Spring(0, SETTLE); // the visitor's drag, on top of `az`
  let orbitGoal = 0;
  let tilt = 0;
  let progress = 0;
  let globe = HOME_LON;
  let knob = 0;
  let dirty = true;
  let wake = () => {};

  const bg = new Color();
  const bgEnd = new Color();
  const look = new Vector3();

  function goals() {
    const s = stations[station];
    const v = Math.tan((FOV * Math.PI) / 360);
    return {
      x: s.at[0] + s.look[0],
      y: s.look[1],
      z: s.at[1] + s.look[2],
      az: s.az,
      el: s.el,
      dist: Math.max(s.fit[1] / 2 / v, s.fit[0] / 2 / (v * camera.aspect)),
    };
  }

  const press = (key: Key | undefined) => {
    if (!key) return;
    key.held = true;
    wake();
  };

  function mount(el: HTMLElement, on: Handlers) {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const events = new AbortController();
    const { signal } = events;
    el.append(canvas);

    let raf = 0;
    let visible = false;
    let prev = 0;
    let drawn = -Infinity;
    let dragging = false;
    let travel = 0;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let dragSpin = 0;
    let lookX = 0; // pointer position over the window, -1…1
    let lookY = 0;
    let nearX = 0;
    let nearY = 0;
    let pressed: Object3D | null = null;
    let hovered: Station | RoomThing | null = null;
    let fade: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(now - prev, 50) / 1000;
      prev = now;
      const t = { dt, still };
      const ease = (from: number, to: number, rate: number) => {
        const next = approach(from, to, rate, t);
        if (next !== from) dirty = true;
        return next;
      };

      // Camera
      const goal = goals();
      for (const k of Object.keys(flight) as (keyof typeof flight)[]) {
        const s = flight[k];
        if (!placed || still) {
          if (s.x !== goal[k]) dirty = true;
          s.jump(goal[k]);
        } else if (s.x !== goal[k] || s.v) {
          s.step(goal[k], dt);
          dirty = true;
        }
      }
      if (!dragging && !still && (orbit.x !== orbitGoal || orbit.v)) {
        const before = orbit.x;
        orbit.step(orbitGoal, dt);
        globe += orbit.x - before;
        dirty = true;
      }
      if (!dragging) tilt = ease(tilt, 0, 4);
      nearX = ease(nearX, still ? 0 : lookX, 5);
      nearY = ease(nearY, still ? 0 : lookY, 5);

      // Backdrop and desk take the station's colour
      const pair = stations[station].color[theme];
      bg.set(pair[0]).lerp(bgEnd.set(pair[1]), progress);
      const k = placed && !still ? 1 - Math.exp(-4 * dt) : 1;
      const off =
        Math.abs(background.r - bg.r) + Math.abs(background.g - bg.g) + Math.abs(background.b - bg.b);
      if (off > 0.002) {
        background.lerp(bg, k);
        dirty = true;
      } else if (off > 0) {
        background.copy(bg);
        dirty = true;
      }
      top.uniforms.color.value.copy(background).multiplyScalar(theme === "dark" ? 1.5 : 0.84);
      placed = true;

      // Objects
      const info: Omit<Tick, "active"> = {
        dt,
        now,
        still,
        progress,
        spin: dragging ? dragSpin : orbit.v,
      };
      for (const name of Object.keys(objects) as Station[]) {
        const o = objects[name];
        if (o.update?.({ ...info, active: name === station })) dirty = true;
        if (o.hop < 1) {
          o.hop = still ? 1 : Math.min(1, o.hop + dt * 2.4);
          o.root.position.y = Math.abs(Math.sin(o.hop * Math.PI * 2)) * 0.32 * (1 - o.hop);
          dirty = true;
        }
      }
      for (const thing of things) {
        if (thing.update?.({ ...info, active: false })) dirty = true;
      }
      for (const key of computer.keys.values()) {
        const down = ease(key.down, key.held ? 1 : 0, 32);
        if (down === key.down) continue;
        key.down = down;
        key.mesh.position.y = key.rest - down * 0.07;
      }
      knob = ease(knob, theme === "dark" ? -0.9 : 0.9, 14);
      computer.knob.rotation.z = knob;

      // The CRT, while the camera is near enough to see it
      const crt = Math.abs(flight.x.x) < 9;
      if (!still) globe += GLOBE * dt * 1000;
      if (crt && (now - drawn >= SCREEN_MS || (still && dirty))) {
        drawn = now;
        if (!still) for (const thing of things) thing.loop?.(now);
        screen.draw(globe, still || now % (BLINK_MS * 2) < BLINK_MS);
        dirty = true;
      }

      if (dirty) {
        draw();
        dirty = false;
        if (visible && still) raf = requestAnimationFrame(tick);
      }
      if (visible && !still) raf = requestAnimationFrame(tick);
    };

    const draw = () => {
      const az = flight.az.x - orbit.x + nearX * 0.07;
      const el = Math.max(0.02, Math.min(1.2, flight.el.x + tilt + nearY * 0.05));
      // Pull back while crossing the desk, so the flight reads as one.
      const dist = flight.dist.x * (1 + Math.min(0.55, Math.abs(flight.x.v) * 0.028));
      look.set(flight.x.x, flight.y.x, flight.z.x);
      camera.position.set(
        look.x + dist * Math.sin(az) * Math.cos(el),
        look.y + dist * Math.sin(el),
        look.z + dist * Math.cos(az) * Math.cos(el),
      );
      camera.lookAt(look);
      // From behind, the wall would hide the desk.
      wall.root.visible = camera.position.z > WALL_Z;
      renderer.render(scene, camera);
    };

    wake = () => {
      dirty = true;
      if (!visible || raf) return;
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    };

    /**
     * On phones the stage scrolls away with the page. The canvas keeps its
     * size (resizing it on every scroll frame is slow); the view is drawn into
     * the part still on screen, so the object shrinks with it instead of being
     * cut off, until the part is too low to show anything.
     */
    let shown = 0;
    const frame = () => {
      const { clientWidth: w, clientHeight: h } = el;
      const r = el.getBoundingClientRect();
      const next = Math.round(Math.min(h, Math.max(MIN_VIEW, r.bottom - Math.max(r.top, 0))));
      if (!w || next < 1 || next === shown) return;
      const before = goals().dist;
      shown = next;
      camera.aspect = w / next;
      camera.updateProjectionMatrix();
      renderer.setViewport(0, 0, w, next);
      outline.uniforms.resolution.value.set(w, next);
      // Rescale, so a flight under way goes on undisturbed.
      flight.dist.x *= goals().dist / before;
      on.onLeaving(next < h * 0.7);
      wake();
    };

    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      shown = 0; // setSize reset the viewport
      frame();
      flight.dist.jump(goals().dist);
      // Draw now: resizing cleared the canvas, and waiting a frame would flash.
      if (placed) draw();
      wake();
    });
    resize.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(el);

    const wide = matchMedia("(min-width: 64rem)"); // Tailwind's lg
    const scrolled = () => {
      frame();
      const room = document.documentElement.scrollHeight - innerHeight;
      // Beside the page the object plays along to its end; above it (phones),
      // while it can still be seen. A page too short to scroll shows the end.
      const range = wide.matches ? room * 0.92 : Math.min(room * 0.92, el.clientHeight * 0.55);
      const next = room > 40 ? Math.min(1, Math.max(0, scrollY / range)) : 1;
      if (next === progress) return;
      progress = next;
      wake();
    };
    window.addEventListener("scroll", scrolled, { signal, passive: true });
    const page = new ResizeObserver(scrolled);
    page.observe(document.body);

    /** What is under the pointer, and which object it belongs to. */
    const pick = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ray.setFromCamera(
        new Vector2(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          1 - ((e.clientY - (r.bottom - shown)) / shown) * 2,
        ),
        camera,
      );
      // First hit only, so an object hides what is behind it.
      const hit = ray.intersectObjects(scene.children.filter((o) => o.visible), true)[0]?.object;
      if (!hit) return null;
      let o: Object3D | null = hit;
      while (o && !o.userData.station && !o.userData.thing) o = o.parent;
      if (!o) return null;
      const thing: Thing | undefined = o.userData.thing;
      if (thing) return { thing };
      const control = hit.userData.key || hit.parent === computer.knob ? hit : null;
      return { station: o.userData.station as Station, hit, control };
    };

    const hover = (next: Station | RoomThing | null) => {
      clearTimeout(fade);
      if (next === hovered) return;
      hovered = next;
      on.onHover(next);
    };

    const release = () => {
      const key: Key | undefined = pressed?.userData.key;
      if (key) key.held = false;
      pressed = null;
      wake();
    };

    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      dragging = true;
      travel = 0;
      dragSpin = 0;
      orbit.v = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = e.timeStamp;
      el.setPointerCapture(e.pointerId);
      if (station === "home") {
        const under = pick(e);
        pressed = under && !under.thing ? under.control : null;
      }
      press(pressed?.userData.key);
    }, { signal });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) {
        if (e.pointerType !== "mouse") return;
        const at = pick(e);
        if (at?.thing) {
          hover(at.thing.id ?? null);
          el.dataset.cursor = at.thing.tap ? "pointer" : "";
          return;
        }
        const other = at && at.station !== station ? at.station : null;
        hover(other);
        const tappable = at && (other || at.control || objects[at.station].tap);
        el.dataset.cursor = tappable ? "pointer" : "";
        return;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      travel += Math.abs(dx) + Math.abs(dy);
      if (travel <= TAP_PX) return;
      if (pressed) release();
      hover(null);
      el.dataset.cursor = "grabbing";
      const turn = (dx * Math.PI) / el.clientWidth;
      const dt = Math.max(e.timeStamp - lastT, 1) / 1000;
      orbit.x += turn;
      globe += turn;
      if (e.pointerType === "mouse") {
        tilt = Math.max(-0.4, Math.min(0.8, tilt + (dy * 1.2) / el.clientWidth));
      }
      dragSpin = 0.7 * (turn / dt) + 0.3 * dragSpin;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = e.timeStamp;
      if (travel > 12) on.onSpin();
      wake();
    }, { signal });

    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.dataset.cursor = "";
      if (travel <= TAP_PX && e.type === "pointerup") {
        const at = pick(e);
        if (at?.thing) {
          at.thing.tap?.();
          hover(at.thing.id ?? null);
          // Touch has no "leave", so the line goes away by itself.
          if (e.pointerType !== "mouse") fade = setTimeout(() => hover(null), 4000);
        } else if (at && at.station !== station) on.onOpen(at.station);
        else if (pressed) {
          const key: Key | undefined = pressed.userData.key;
          if (!key) on.onTheme(theme === "dark" ? "light" : "dark");
          else if (key.char) screen.type(key.char);
        } else if (at) objects[at.station].tap?.(at.hit);
      }
      release();
      // A pause before letting go means no fling.
      const flung = !still && travel > TAP_PX && e.timeStamp - lastT <= 80;
      orbit.v = flung ? Math.max(-MAX_FLING, Math.min(MAX_FLING, dragSpin)) : 0;
      // Glide to where the fling would end, then to the nearest front view.
      const full = 2 * Math.PI;
      orbitGoal = Math.round((orbit.x + orbit.v / SETTLE) / full) * full;
      if (Math.abs(orbit.v) >= WHEE) on.onWhee();
      wake();
    };
    el.addEventListener("pointerup", up, { signal });
    el.addEventListener("pointercancel", up, { signal });
    el.addEventListener("pointerleave", () => hover(null), { signal });

    // The view follows the mouse a little.
    if (!still && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      window.addEventListener("pointermove", (e) => {
        lookX = (e.clientX / innerWidth) * 2 - 1;
        lookY = (e.clientY / innerHeight) * 2 - 1;
      }, { signal, passive: true });
    }

    // On the home page, typing presses the computer's keys. The text only goes
    // to its drawn screen. Skipped in fields, dialogs and shortcuts.
    window.addEventListener("keydown", (e) => {
      if (station !== "home") return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest("input, textarea, select, [contenteditable], dialog[open]")) return;
      press(computer.keys.get(e.code));
      // Space and Enter on a focused link or button belong to that control.
      if ((e.key === " " || e.key === "Enter") && target?.closest("a, button")) return;
      if (e.key.length === 1 || ["Backspace", "Enter", "Escape"].includes(e.key)) screen.type(e.key);
      wake();
    }, { signal });
    const lift = (code?: string) => {
      for (const [c, key] of computer.keys) if (!code || c === code) key.held = false;
      wake();
    };
    window.addEventListener("keyup", (e) => {
      // macOS sends no keyup for letters released while ⌘ is held.
      lift(e.key === "Meta" ? undefined : e.code);
    }, { signal });
    window.addEventListener("blur", () => lift(), { signal });

    return () => {
      clearTimeout(fade);
      events.abort();
      resize.disconnect();
      page.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
      release();
      lift();
      wake = () => {};
      canvas.remove();
    };
  }

  return {
    mount,
    setTheme(next: Theme) {
      theme = next;
      kit.setTheme(next);
      computer.setTheme(next);
      wall.setTheme(next);
      shade.opacity = next === "dark" ? 0.32 : 0.14;
      wake();
    },
    /** Flies the camera to another object. */
    go(next: Station) {
      station = next;
      // Unwind the drag along the way.
      const full = 2 * Math.PI;
      orbitGoal = Math.round(orbit.x / full) * full;
      wake();
    },
    hop(name: Station) {
      if (name === station || objects[name].hop < 1) return;
      objects[name].hop = 0;
      wake();
    },
  };
}
